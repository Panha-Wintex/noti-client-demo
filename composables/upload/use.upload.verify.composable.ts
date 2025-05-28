import type { UploadUserFile } from "element-plus";
import { errorNotification, successNotification } from "~/helpers/notification";
import { verifyUploadFileService } from "~/services/upload/verify.upload.file.service";
import type { CreateVerifyFileDTO } from "~/types/dto/contact/contact.dto";
import { useI18n } from 'vue-i18n'
import type { Status } from "~/types/common/state.common";
import type { Item } from "~/types/common/select.common";

interface State extends Status {
  verifiedResults: Item<number>[];
}

export default function () {
  const { t } = useI18n() 

  const state = reactive<State>({
    status: "loading",
    verifiedResults: [
      { label: 'Total contacts', value: 0 },
      { label: 'Total valid', value: 0 },
      { label: 'Total invalid', value: 0 },
      { label: 'Total duplicated', value: 0 },
      { label: 'Total blacklisted', value: 0 }
    ]
  })

  const verifyUploadFile = async (
    payload: CreateVerifyFileDTO,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    const { data, message, status } = await verifyUploadFileService({ payload })
  
    if (status === "error") {
      errorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return state.verifiedResults
    }
  
    if (!data) {
      return state.verifiedResults
    }
  
    await onSuccess?.()
    successNotification({ title: t('success'), message: 'Verified!' })
  
    state.verifiedResults = [
      { label: 'Total contacts', value: data.total },
      { label: 'Total valid', value: data.valid },
      { label: 'Total invalid', value: data.phone_invalid },
      { label: 'Total duplicated', value: data.phone_duplicated },
      { label: 'Total blacklisted', value: data.phone_blacklisted }
    ]
  };

  return { verifyUploadFile, ...toRefs(state) }
}
