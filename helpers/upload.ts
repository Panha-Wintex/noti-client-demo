import type { UploadRawFile } from "element-plus"
import { errorNotification } from "./notification"

export const beforeUploadImage = (file: UploadRawFile) => {
  const isJPGorPNG = file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg'
  if (!isJPGorPNG) {
    errorNotification({
      title: 'Upload Failed', 
      message: 'You can only upload JPG, JPEG, or PNG files!'
    })
    return false
  }
  return true
}