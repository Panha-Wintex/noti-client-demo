<template>
  <div>
    <ElForm 
      :ref="useContactGroup.formRef" 
      :model="useContactGroup.form" 
      :rules="useContactGroup.formRules.value"
      class="space-y-5"
    >
      <ElFormItem prop="name">
        <SharedInput v-model="useContactGroup.form.value.name" :label="$t('group_contact_name')"
          :placeholder="$t('enter_your_group_contact_name')" />
      </ElFormItem>

      <ElFormItem prop="countryCodeUid">
        <SharedSelect
          v-model="useContactGroup.form.value.countryCodeUid"
          :disabled="data?.uid"
          :items="useCountry.countryCodeOptions.value"
          filterable
          remote
          reserve-keyword
          remote-show-suffix
          :remote-method="countrySelectRemoteMethod"
          :label="$t('Country Code')"
          :placeholder="$t('Select country code')"
          />
      </ElFormItem>

      <ElFormItem prop="status">
        <div class="flex gap-2 items-center">
          <el-switch v-model="useContactGroup.form.value.isActive" />
          <div>
            <shared-typography tag="span" variant="body-small" class="text-slate-600"
              :label="useContactGroup.form.value.isActive ? $t('active') : $t('inactive')" />
          </div>
        </div>
      </ElFormItem>

      <div class="flex flex-col-reverse md:flex-row gap-2">
        <div class="md:w-full">
          <SharedButton @click="handleCancelClick" variants="outline" class="!text-secondary-600 !border-secondary-600">
            <SharedTypography tag="p" variant="body-small" :label="$t('cancel')" />

          </SharedButton>
        </div>
        <div class="md:w-full">
          <ElFormItem>
            <SharedButton :disabled="loading" :loading="loading" type="primary" @click="handleConfirmClick">
              <SharedTypography tag="p" variant="body-small" type="primary" :label="`${data?.uid ? $t('update_now') : $t('create_now')}`" />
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
import type { ContactGroupDTO } from '~/types/dto/contact/contact.group.dto'
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

interface Props {
  data?: ContactGroupDTO
}

interface EmitEvents {
  (e: 'success'): void
}

const emit = defineEmits<EmitEvents>()

const { data } = defineProps<Props>()
const useContactGroup = useContactGroupComposable()
const { countryCodeOptions, countries, get } = useCountryComposable()
const { config } = useWebConfigStore()
const dialogStore = useDialogStore()
const { isDialogOpen } = storeToRefs(dialogStore)
const loading = ref<boolean>(false)
const useCountry = useCountryComposable();
const selectLoading = ref<boolean>(false)

if(data){
  useContactGroup.setForm(data)
  useCountry.countries.value.push(data.country_code)
}

if(!useContactGroup.form.value.countryCodeUid){
  useContactGroup.form.value.countryCodeUid = countries.value?.find((country) => country.name.toLowerCase() === 'cambodia')?.uid || ''
}

const countrySelectRemoteMethod = useDebounceFn(async (query: string) => {
  selectLoading.value = true;
  useCountry.query.value.q = query
  await useCountry.get(config?.brand_key as string);
  selectLoading.value = false;
}, DEFAULT_DEBOUNCE_MS);

const handleConfirmClick = async () => {
  loading.value = true
  data?.uid
    ? await useContactGroup.update(data.uid, () => emit('success')) 
    : await useContactGroup.create(() => emit('success'))
  loading.value = false
}

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>