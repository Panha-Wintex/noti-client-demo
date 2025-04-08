<template>
  <el-upload 
    v-bind="$attrs" 
    ref="upload"
    :on-exceed="handleExceed"
    :action="uploadEndpoint"
    :auto-upload="true"
    :headers="header"
    :data="requestData"
    multiple
    :drag="variant === 'Drag'"
    >
    <div v-if="variant === 'Drag'">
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
    </div>
    <div>
      <SharedButton v-if="variant === 'Button'">{{ buttonLabel }}</SharedButton>
    </div>
  </el-upload>
</template>

<script setup lang="ts">
import { type UploadInstance, type UploadProps, type UploadRawFile } from 'element-plus'
import { genFileId } from 'element-plus'
import type { DocumentUploadType } from '~/types/common/document.common'

interface Props {
  variant?: 'Drag' | 'Button'
  buttonLabel?: string
  remarks?: string
  requestData?: {
    type?: DocumentUploadType,
    imgWidth?: string
    imgHeight?: string
  }
}

const props = withDefaults(defineProps<Props>(), {
  remarks: 'For successful import of supported files: .doc, .docx, .pdf, .xlsx, .xls, .jpg, .png, .jpeg',
  requestData: () => ({
    type: 'sender-document'
  }),
  variant: 'Drag',
  buttonLabel: 'Click to upload'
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
  const file = files[0] as UploadRawFile
  upload.value!.clearFiles()
  file.uid = genFileId()
  upload.value!.handleStart(file)
  upload.value?.submit()
}
</script>
