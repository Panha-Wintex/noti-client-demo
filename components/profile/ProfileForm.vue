<template>
  <div>
    <ElForm :ref="useUser.formRef" :model="useUser.form" :rules="useUser.formRules.value" class="space-y-5">
      <ElFormItem prop="fullname">
        <SharedInput v-model="useUser.form.value.fullname" label="Full name" placeholder="Full name" />
      </ElFormItem>
      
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
            :before-upload="beforeUploadImage"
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
            <SharedButton :disabled="loading" type="primary" @click="handleConfirmClick">
              <div class="flex gap-3 items-center justify-center">
                <IconsLoader v-show="loading" class="text-white"/>
                <SharedTypography tag="p" variant="body-small" type="primary"
                  label="Update Now" />
              </div>
            </SharedButton>
          </ElFormItem>
        </div>
      </div>
    </ElForm>
  </div>
</template>

<script setup lang="ts">
import useUserComposable from '~/composables/user/use.user.composable';
import { beforeUploadImage } from '~/helpers/upload';
import type { DocumentUploadType } from '~/types/common/document.common';
import type { UserDTO } from '~/types/dto/user/user.dto';
import { MEMBER_TYPE } from '~/utils/constants/member-type.constant';

interface Props {
  data: UserDTO
  onSuccess: () => Promise<void> | void
}

const useUser = await useUserComposable()
const props = defineProps<Props>()
const dialogStore = useDialogStore() 
const { isDialogOpen } = storeToRefs(dialogStore)
const loading = ref<boolean>(false)

const requestData = {
  type: 'avatar' as DocumentUploadType
}

useUser.setForm(props.data)

const handleConfirmClick = async () => {
  loading.value = true
  await useUser.update(async() => { await props.onSuccess() })
  loading.value = false
}

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>

<style scoped>

</style>