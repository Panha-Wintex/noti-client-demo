import type { UploadUserFile } from 'element-plus';
import type { Status } from '~/types/common/state.common';
import { errorNotification, successNotification } from '~/helpers/notification';
import { verifyUploadFileService } from '~/services/upload/verify.upload.file.service';
import type { UploadContactDTO, VerifyFileDTO } from '~/types/dto/contact/contact.dto';
import { uploadContactFileService } from '~/services/contact/upload.contact.file.service';
import type { Item } from '~/types/common/select.common';

interface State extends Status {
  document?: UploadUserFile[] | null;
  verifiedResults: Item<number>[];
}

export default function () {
  const { t } = useI18n()

  const state = reactive<State>({
    status: "pending",
    document: [] as UploadUserFile[],
    verifiedResults: [],
  });
  

  const uploadFile = async (
    groupUid: string,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {

    if (!state.document || state.document.length <= 0) {
      errorNotification({ title: t('something_wrong'), message: t('notification.file_not_found') })
      await onError?.()
      return
    }

    const payload: UploadContactDTO = {
      //@ts-ignore 
      filePath: state.document[0].response.data[0].filePath as string,
    }
    state.status = 'pending'
    const { data, message, status } = await uploadContactFileService({
      payload, path: {
        group_uid: groupUid
      }
    })
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }

    await onSuccess?.()
    successNotification({ title: t('success'), message: 'Contact uploaded successfully!' })
  }

  const verifyUploadFile = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {

    if (!state.document || state.document.length <= 0) {
      errorNotification({ title: t('something_wrong'), message: t('notification.file_not_found') })
      await onError?.()
      return
    }

    const payload: VerifyFileDTO = {
      //@ts-ignore
      filePath: state.document[0].response.data[0].filePath as string,
      type: 'contact'
    }

    state.status = 'pending'
    const { data, message, status } = await verifyUploadFileService({ payload })
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }

    if (!data) {
      return
    }

    const results = [
      { label: 'Total contacts', value: data.total },
      { label: 'Total valid', value: data.valid },
      { label: 'Total invalid', value: data.phone_invalid },
      { label: 'Total duplicated', value: data.phone_duplicated },
      { label: 'Total blacklisted', value: data.phone_blacklisted }
    ]

    state.verifiedResults = results
    await onSuccess?.()
    successNotification({ title: t('success'), message: 'Verified!' })
  };

  const reset = () => {
    state.document = [] as UploadUserFile[]
    state.verifiedResults = []
  }


  return {
    ...toRefs(state),
    reset,
    uploadFile,
    verifyUploadFile
  };
}
