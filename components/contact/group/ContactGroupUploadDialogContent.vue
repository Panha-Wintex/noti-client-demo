<template>
  <div>
    <ElForm :ref="useContactGroup.formRef" :model="useContactGroup.form" :rules="useContactGroup.formRules.value"
      class="space-y-5">
      <ElFormItem prop="sender">
        <SharedInput v-model="useContactGroup.form.value.name" label="Group Contact Name"
          placeholder="Enter your group contact name" />
      </ElFormItem>

      <ElFormItem prop="category">
        <SharedSelect :items="countryCodes" v-model="useContactGroup.form.value.countryCodeUid" label="Country Code"
          placeholder="Category" />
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

      <SharedButton @click="handleDownloadExampleClick">
        <SharedTypography tag="p" variant="body-small" label="Download example" />
      </SharedButton>

      <ElFormItem prop="document">
        <SharedUpload :limit="1" class="w-full" />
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
                label="Next" />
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
import useGetCountryComposable from '~/composables/country/use.get.country.composable'

const { getCountries, countries } = useGetCountryComposable()
const useContactGroup = useContactGroupComposable()
const dialogStore = useDialogStore()
const { isDialogOpen, resetData, isEdit } = storeToRefs(dialogStore)

resetData.value = useContactGroup.reset

const countryCodes = computed(() => {
  const codes = countries.value.map((country) => {
    return { label: `${country.name} (${country.dialing_code})`, value: country.uid }
  })

  return codes
})

const confirmButtonDisabled = computed(() => {
  const disabled = useContactGroup.status.value === 'pending' ? true : false
  return disabled
})

const onSuccess = async () => {
  await useContactGroup.get()
  isDialogOpen.value = false
}

const handleDownloadExampleClick = () => {
  console.log('download')
}

const handleConfirmClick = async () => {
  isEdit.value
    ? await useContactGroup.update(useContactGroup.contactGroup.value.uid, onSuccess)
    : await useContactGroup.create(onSuccess)
}

const handleCancelClick = () => {
  isDialogOpen.value = false
}

await getCountries()

</script>