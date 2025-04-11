<template>
  <div>
    <ElForm :ref="useContact.formRef" :model="useContact.form" :rules="useContact.formRules.value"
      class="space-y-5">
      <ElFormItem prop="phone">
        <SharedInput v-model="useContact.form.value.phone" label="Phone"
          placeholder="Phone number" />
      </ElFormItem>

      <ElFormItem prop="status">
        <div class="flex gap-2 items-center">
          <el-switch v-model="useContact.form.value.isActive" />
          <div>
            <shared-typography tag="span" variant="body-small" class="text-slate-600"
              :label="useContact.form.value.isActive ? 'Active' : 'Inactive'" />
          </div>
        </div>
      </ElFormItem>

      <div class="flex flex-col-reverse md:flex-row gap-2">
        <div class="md:w-full">
          <SharedButton @click="handleCancelClick" variants="outline" class="!text-secondary-600 !border-secondary-600">
            <SharedTypography tag="p" variant="body-small" label="Cancel" />
          </SharedButton>
        </div>
        <div class="md:w-full">
          <ElFormItem>
            <SharedButton :disabled="confirmButtonDisabled" type="primary" @click="handleConfirmClick">
              <SharedTypography v-show="!confirmButtonDisabled" tag="p" variant="body-small" type="primary"
                :label="`${isEdit ? 'Update Now' : 'Create Now'}`" />
              <IconsLoader v-show="confirmButtonDisabled" class="text-white" />
            </SharedButton>
          </ElFormItem>
        </div>
      </div>
    </ElForm>
  </div>
</template>

<script setup lang="ts">
import useContactComposable from '~/composables/contact/use.contact.composable'

const useContact = useContactComposable()
const dialogStore = useDialogStore()
const { isDialogOpen, resetData, isEdit } = storeToRefs(dialogStore)

resetData.value = useContact.reset

const confirmButtonDisabled = computed(() => {
  const disabled = useContact.status.value === 'pending' ? true : false
  return disabled
})

const onSuccess = async () => {
  await useContact.get()
  isDialogOpen.value = false
}

const handleConfirmClick = async () => {
  isEdit.value
    ? await useContact.update(useContact.contact.value.uid, onSuccess)
    : await useContact.create(onSuccess)
}

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>