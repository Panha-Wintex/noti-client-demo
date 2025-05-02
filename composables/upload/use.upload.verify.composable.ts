import type { UploadUserFile } from "element-plus";
import { ErrorNotification, SuccessNotification } from "~/helpers/notification";
import { verifyUploadFileService } from "~/services/upload/verify.upload.file.service";
import type { VerifyFileDTO } from "~/types/dto/contact/contact.dto";
import { useI18n } from 'vue-i18n'

export default function () {
  const { t } = useI18n() 

  const verifyUploadFile = async (
    document: UploadUserFile[] | null,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ): Promise<{label: string, value: number}[]> => {
    let results = [
      { label: 'Total contacts', value: 0 },
      { label: 'Total valid', value: 0 },
      { label: 'Total invalid', value: 0 },
      { label: 'Total duplicated', value: 0 },
      { label: 'Total blacklisted', value: 0 }
    ]
  
    if (!document || document.length == 0) {
      return results
    }
  
    const payload: VerifyFileDTO = {
      //@ts-ignore
      filePath: document[0].response.data[0].filePath as string,
      type: 'campaign'
    }
  
    const { data, message, status } = await verifyUploadFileService({ payload })
  
    if (status === "error") {
      ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return results
    }
  
    if (!data) {
      return results
    }
  
    await onSuccess?.()
    SuccessNotification({ title: t('success'), message: 'Verified!' })
  
    results = [
      { label: 'Total contacts', value: data.total },
      { label: 'Total valid', value: data.valid },
      { label: 'Total invalid', value: data.phone_invalid },
      { label: 'Total duplicated', value: data.phone_duplicated },
      { label: 'Total blacklisted', value: data.phone_blacklisted }
    ]
  
    return results
  };

  return { verifyUploadFile }
}
