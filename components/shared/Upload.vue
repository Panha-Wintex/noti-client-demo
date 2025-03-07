<template>
  <el-upload 
    v-bind="$attrs" 
    ref="upload"
    class="upload-demo" 
    :on-exceed="handleExceed"
    :action="uploadEndpoint"
    :auto-upload="true"
    :headers="header"
    :data="requestData"
    multiple
    drag
    >
    <div class="flex justify-center pb-4">
      <IconsUploadFile class="!w-[40px] !h-[40px]" />
    </div>
    <div class="flex gap-1 justify-center">
      <SharedTypography tag="p" variant="body-medium" weight="medium" class="text-gray-600" label="Drag & Drop or" />
      <SharedTypography tag="p" variant="body-medium" weight="medium" class="text-primary" label="Choose file" />
      <SharedTypography tag="p" variant="body-medium" weight="medium" class="text-gray-600" label="to upload" />
    </div>
    <SharedTypography tag="p" variant="body-extra-small" class="text-secondary-600"
      :label="remarks" />
  </el-upload>
</template>

<script setup lang="ts">
import { type UploadInstance, type UploadProps, type UploadRawFile } from 'element-plus'
import { genFileId } from 'element-plus'

interface Props {
  remarks?: string
  type?: 'avatar' | 'contact' | 'campaign' | 'people-certified' | 'company-certified' | 'invoice' | 'sender-document' | 'export',
  requestData?: {
    type?: 'avatar' | 'contact' | 'campaign' | 'people-certified' | 'company-certified' | 'invoice' | 'sender-document' | 'export',
    imgWidth?: string
    imgHeight?: string
  }
}

const props = withDefaults(defineProps<Props>(), {
  remarks: 'For successful import of supported files: .doc, .docx, .pdf, .xlsx, .xls, .jpg, .png, .jpeg',
  requestData: () => ({
    type: 'sender-document'
  })
})

const token = useCookie('$auth')
const { locale } = useI18n()
const runtimeConfig = useRuntimeConfig()
const uploadEndpoint = `${runtimeConfig.public.api}/upload`

const header = {
  'Authorization': `Bearer ${token.value}`,
  'Accept-Language': locale.value,
}

const upload = ref<UploadInstance>()

const handleExceed: UploadProps['onExceed'] = (files) => {
  upload.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  upload.value!.handleStart(file)
}
</script>
