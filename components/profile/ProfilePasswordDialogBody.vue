<template>
  <div>
    <ElForm :ref="useAuthPassword.formRef" :model="useAuthPassword.form.value.fields" :rules="useAuthPassword.form.value.rules" class="space-y-4">
      <ElFormItem prop="oldPassword">
        <SharedInput v-model="useAuthPassword.form.value.fields.oldPassword" type="password" label="Old Password" placeholder="Old Password" />
      </ElFormItem>

      <ElFormItem prop="newPassword">
        <SharedInput v-model="useAuthPassword.form.value.fields.newPassword" type="password" label="New Password" placeholder="New Password" />
      </ElFormItem>

      <ElFormItem prop="confirmPassword">
        <SharedInput v-model="useAuthPassword.form.value.fields.confirmPassword" type="password" label="Confirm Password" placeholder="Confirm Password" />
      </ElFormItem>

      <div class="flex flex-col-reverse md:flex-row gap-2 col-span-2 pt-2">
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
import useAuthPasswordComposable from '~/composables/auth/use.auth.password.composable';

const dialogStore = useDialogStore() 
const { isDialogOpen } = storeToRefs(dialogStore)
const useAuthPassword = useAuthPasswordComposable()

const confirmButtonDisabled = computed(() => {
  const disabled = useAuthPassword.status.value === 'pending' ? true : false
  return disabled
})

const handleConfirmClick = async () => {
  await useAuthPassword.reset()
}

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>

<style scoped>

</style>