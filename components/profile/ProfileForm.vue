<template>
  <div>
    <ElForm :ref="useUser.formRef" :model="useUser.form" :rules="useUser.formRules.value" class="space-y-5">
      <ElFormItem prop="fullname">
        <SharedInput v-model="useUser.form.value.fullname" :label="$t('profile.full_name')" :placeholder="$t('profile.full_name')"  />
      </ElFormItem>
      
      <ElFormItem prop="email">
        <SharedInput v-model="useUser.form.value.email" :label="$t('email')" :placeholder="$t('email')" />
      </ElFormItem>

      <ElFormItem prop="phone">
        <SharedPhoneInput 
          v-model:selectCountryUid="useUser.form.value.countryUid" 
          v-model="useUser.form.value.phone"
          :label="$t('phone')" 
          :default-countries="[{...data?.country_code}] as CountryDTO[]"
        />
      </ElFormItem>

      <ElFormItem prop="type">
        <SharedSelect 
          :items="MEMBER_TYPE" 
          v-model="useUser.form.value.type" 
          :label="$t('member_type')"
          :placeholder="$t('member_type')"
        />
      </ElFormItem>

      <div>
        <label>
          <SharedTypography tag="p" variant="body-small" :label="$t('profile.avatar')" />
        </label>
        <ElFormItem prop="document">
          <SharedUpload 
            v-model:file-list="useUser.form.value.document" 
            type="avatar"
            :request-data="requestData"
            :limit="1" 
            :remarks="$t('for_successful_import_of_supported_files') + ': .jpg, .png, .jpeg'"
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
            <SharedTypography  tag="p" variant="body-small" :label="$t('cancel')" />

          </SharedButton>
        </div>
        <div class="md:w-full">
          <ElFormItem>
            <SharedButton :disabled="loading" :loading="loading" type="primary" @click="handleConfirmClick">
              <SharedTypography tag="p" variant="body-small" type="primary" :label="$t('update_now')"/>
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
import type { CountryDTO } from '~/types/dto/country/country.dto';
import type { UserDTO } from '~/types/dto/user/user.dto';
import { MEMBER_TYPE } from '~/utils/constants/member-type.constant';

interface Props {
  data: UserDTO | null
}

interface EmitEvents {
  (e: 'success'): void
}

const emit = defineEmits<EmitEvents>()

const useUser = useUserComposable()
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
  await useUser.update(() => emit('success'))
  loading.value = false
}

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>

<style scoped>

</style>