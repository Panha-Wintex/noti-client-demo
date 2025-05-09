<template>
  <el-upload v-show="!hasUploaded" v-bind="$attrs" ref="upload" :on-exceed="handleExceed" :action="uploadEndpoint"
    :auto-upload="true" :headers="header" :data="requestData" multiple :drag="variant === 'Drag'"
    :before-upload="handleBeforeUpload" :show-file-list="false">
    <div v-if="variant === 'Drag'">
      <div class="flex justify-center pb-4">
        <IconsUploadFile class="!w-[40px] !h-[40px]" />
      </div>
      <div class="flex gap-1 justify-center">
        <SharedTypography tag="p" variant="body-medium" weight="medium" class="text-gray-600" label="Drag & Drop or" />
        <SharedTypography tag="p" variant="body-medium" weight="medium" class="text-primary" label="Choose file" />
        <SharedTypography tag="p" variant="body-medium" weight="medium" class="text-gray-600" label="to upload" />
      </div>
      <SharedTypography tag="p" variant="body-extra-small" class="text-secondary-600" :label="remarks" />
    </div>
    <div v-else>
      <slot />
    </div>
  </el-upload>
  <div v-show="hasUploaded" class="border border-secondary-200 rounded-lg flex justify-between p-4 w-full">
    <div class="flex gap-2 w-full">
      <div>
        <IconsFilePin class="text-secondary-800" />
      </div>
      <div class="flex flex-col w-[90%]">
        <shared-typography tag="span" variant="body-small" weight="medium" :label="name"
          class="text-secondary-900 dark:text-button-secondary" />
        <div class="flex items-center gap-2 w-full">
          <shared-typography tag="span" variant="body-small" weight="normal" :label="formatFileSize(size)"
            class="text-secondary-800 dark:text-secondary-600" />
          <shared-typography tag="span" variant="body-small" weight="normal" label="-"
            class="text-secondary-800 dark:text-secondary-600" />
          <shared-typography tag="span" variant="body-small" weight="normal" :label="`${percentage}% uploaded`"
            class="text-secondary-800 dark:text-secondary-600" />
        </div>
        <div class="hidden lg:flex">
          <el-progress :percentage="percentage" style="width: 100%" />
        </div>
        <div class="lg:hidden">
          <el-progress :percentage="percentage" style="width: 100%" />
        </div>
      </div>
      <div @click="handleCancel" class="flex justify-end cursor-pointer w-[10%]">
        <IconsTrash class="text-secondary-800" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { type UploadInstance, type UploadProps, type UploadRawFile } from 'element-plus'
import { genFileId } from 'element-plus'
import { formatFileSize } from '~/helpers/file'
import type { DocumentUploadType } from '~/types/common/document.common'

interface Props {
  variant?: 'Drag' | 'custom'
  buttonLabel?: string
  remarks?: string
  buttonWidth?: string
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
const hasUploaded = ref(false)
const file = ref<UploadRawFile | null>(null)

const name = computed(() => file.value?.name || '')
const size = computed(() => file.value?.size || 0)
const percentage = ref(0)


const handleExceed: UploadProps['onExceed'] = (files) => {
  const file = files[0] as UploadRawFile
  upload.value!.clearFiles()
  file.uid = genFileId()
  upload.value!.handleStart(file)
  upload.value?.submit()
}

const handleBeforeUpload = (rawFile: UploadRawFile) => {
  hasUploaded.value = true
  file.value = rawFile

  setTimeout(() => {
    percentage.value = 100;
  }, 1000);
}

const handleCancel = () => {
  hasUploaded.value = false
  upload.value?.clearFiles()
}

</script>