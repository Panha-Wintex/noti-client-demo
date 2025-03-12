<template>
  <el-upload 
    v-bind="$attrs" 
    ref="upload"
    class="upload-demo" 
    drag
    action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
    :on-exceed="handleExceed"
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
      label="File CSV, XSLS (Limit Phone No 200,000)" />
  </el-upload>
</template>

<script setup lang="ts">
import { type UploadInstance, type UploadProps, type UploadRawFile } from 'element-plus'
import { genFileId } from 'element-plus'

const upload = ref<UploadInstance>()

const handleExceed: UploadProps['onExceed'] = (files) => {
  upload.value!.clearFiles()
  const file = files[0] as UploadRawFile
  file.uid = genFileId()
  upload.value!.handleStart(file)
}
</script>
