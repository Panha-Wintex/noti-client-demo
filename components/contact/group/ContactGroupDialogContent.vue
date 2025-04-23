<template>
  <div>
    <ElForm :ref="useContactGroup.formRef" :model="useContactGroup.form" :rules="useContactGroup.formRules.value"
      class="space-y-5">
      <ElFormItem prop="name">
        <SharedInput v-model="useContactGroup.form.value.name" label="Group Contact Name"
          placeholder="Enter your group contact name" />
      </ElFormItem>

      <ElFormItem prop="countryCodeUid">
        <SharedSelect :items="countryCodes" v-model="useContactGroup.form.value.countryCodeUid" label="Country Code"
          placeholder="Code" />
      </ElFormItem>

      <ElFormItem prop="status">
        <div class="flex gap-2 items-center">
          <el-switch v-model="useContactGroup.form.value.isActive" />
          <div>
            <shared-typography tag="span" variant="body-small" class="text-slate-600"
              :label="useContactGroup.form.value.isActive ? 'Active' : 'Inactive'" />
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
import useContactGroupComposable from '~/composables/contact/use.contact.group.composable'
import { useCountryComposable } from '~/composables/country/use.country.composable'

const useContactGroup = useContactGroupComposable()
const counties = await useCountryComposable()
const dialogStore = useDialogStore()
const { isDialogOpen, resetData, isEdit } = storeToRefs(dialogStore)

resetData.value = useContactGroup.reset


const countryCodes = (counties ?? []).map((country) => {
  return { label: `${country.name} (${country.dialing_code})`, value: country.uid }
})

useContactGroup.form.value.countryCodeUid =  counties?.find((country) => country.name.toLowerCase() === 'cambodia')?.uid || ''

const confirmButtonDisabled = computed(() => {
  const disabled = useContactGroup.status.value === 'pending' ? true : false
  return disabled
})

const onSuccess = async () => {
  await useContactGroup.get()
  isDialogOpen.value = false
}

const handleConfirmClick = async () => {
  isEdit.value
    ? await useContactGroup.update(useContactGroup.contactGroup.value.uid, onSuccess)
    : await useContactGroup.create(onSuccess)
}

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>