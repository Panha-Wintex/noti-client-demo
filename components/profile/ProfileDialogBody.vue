<template>
  <div>
    <ElForm :ref="useUser.formRef" :model="useUser.form" :rules="useUser.formRules.value" class="space-y-5">
      <ElFormItem prop="email">
        <SharedInput v-model="useUser.form.value.email" label="Email" placeholder="Email" />
      </ElFormItem>

      <ElFormItem prop="phone">
        <SharedPhoneInput 
          v-model:select="useUser.form.value.country" 
          v-model="useUser.form.value.phone"
          label="Phone"
        />
      </ElFormItem>

      <ElFormItem prop="type">
        <SharedSelect 
          :items="MEMBER_TYPE" 
          v-model="useUser.form.value.type" 
          label="Member Type"
          placeholder="Member type" 
        />
      </ElFormItem>

      <div>
        <label>
          <SharedTypography tag="p" variant="body-small" label="Avatar" />
        </label>
        <ElFormItem prop="document">
          <SharedUpload 
            v-model:file-list="useUser.form.value.document" 
            type="avatar"
            :request-data="requestData"
            :limit="1" 
            remarks='For successful import of supported files: .jpg, .png, .jpeg'
            class="w-full" 
            :before-upload="beforeUpload"
            accept=".jpg,.png,.jpeg"
            list-type="picture"
          />
        </ElFormItem>
      </div>

      <div class="flex flex-col-reverse md:flex-row gap-2">
        <div class="md:w-full">
          <SharedButton @click="handleCancelClick" variants="outline" class="!text-secondary-600 !border-secondary-600">
            <SharedTypography  tag="p" variant="body-small" label="Cancel" />

          </SharedButton>
        </div>
        <div class="md:w-full">
          <ElFormItem>
            <SharedButton :disabled="confirmButtonDisabled" type="primary" @click="handleConfirmClick">
              <SharedTypography v-show="!confirmButtonDisabled" tag="p" variant="body-small" type="primary"
                label="Update Now" />
              <IconsLoader v-show="confirmButtonDisabled" class="text-white"/>
            </SharedButton>
          </ElFormItem>
        </div>
      </div>
    </ElForm>
  </div>
</template>

<script setup lang="ts">
import type { UploadRawFile } from 'element-plus';
import useUserComposable from '~/composables/user/use.user.composable';
import { ErrorNotification } from '~/helpers/notification';
import type { DocumentUploadType } from '~/types/common/document.common';
import { MEMBER_TYPE } from '~/utils/constants/member-type.constant';

const dialogStore = useDialogStore() 
const { isDialogOpen } = storeToRefs(dialogStore)
const useUser = useUserComposable()

const requestData = {
  type: 'avatar' as DocumentUploadType
}

const confirmButtonDisabled = computed(() => {
  const disabled = useUser.status.value === 'pending' ? true : false
  return disabled
})

const beforeUpload = (file: UploadRawFile) => {
  const isJPGorPNG = file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg'
  if (!isJPGorPNG) {
    ErrorNotification({
      title: 'Upload Failed', 
      message: 'You can only upload JPG, JPEG, or PNG files!'
    })
    return false
  }
  return true
}

const handleConfirmClick = async () => {
  const onSuccess = async() => {
    await useUser.get()
    useUser.form.value.document = []
    isDialogOpen.value = false
  }

  await useUser.update(onSuccess)
}

const handleCancelClick = () => {
  isDialogOpen.value = false
}

await useUser.get()

</script>

<style scoped>

</style>