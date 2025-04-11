<template>
  <div>
    <swiper @swiper="onSwiper" :allow-touch-move="false">
      <!-- Step 1 -->
      <swiper-slide>
        <ElForm :ref="useContactGroup.formRef" :model="useContactGroup.form" :rules="useContactGroup.formRules.value"
          class="space-y-5">
          <ElFormItem prop="name">
            <SharedInput v-model="useContactGroup.form.value.name" label="Group Contact Name"
              placeholder="Enter your group contact name" />
          </ElFormItem>

          <ElFormItem prop="countryCodeUid">
            <SharedSelect :items="countryCodes" v-model="useContactGroup.form.value.countryCodeUid" label="Country Code"/>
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

          <ElFormItem prop="document">
            <SharedUpload 
              v-model:file-list="document" 
              :request-data="requestData"
              :limit="1" 
              remarks='For successful import of supported files: .xlsx, .csv, .txt'
              class="w-full" 
              accept=".xlsx,.csv,.txt"
            />
          </ElFormItem>

          <div class="flex flex-col-reverse md:flex-row gap-2">
            <div class="md:w-full">
              <SharedButton @click="handleCancelClick" variants="outline"
                class="!text-secondary-600 !border-secondary-600">
                <SharedTypography tag="p" variant="body-small" label="Cancel" />
              </SharedButton>
            </div>
            <div class="md:w-full">
              <ElFormItem>
                <SharedButton :disabled="confirmButtonDisabled" type="primary" @click="handleNextClick">
                  <SharedTypography v-show="!confirmButtonDisabled" tag="p" variant="body-small" type="primary"
                    label="Next" />
                  <IconsLoader v-show="confirmButtonDisabled" class="text-white" />
                </SharedButton>
              </ElFormItem>
            </div>
          </div>
        </ElForm>
      </swiper-slide>

      <!-- Step 2 -->
      <swiper-slide>
        <div v-show="verifiedResults" class="h-full">
          <div class="bg-secondary-150 rounded-md p-4 space-y-4 flex-grow">
            <div v-for="(result, index) in verifiedResults" :key="index" class="flex justify-between">
              <SharedTypography tag="p" variant="body-small" :label="result.label" />
              <SharedTypography tag="p" variant="body-small" :label="String(result.value)" />
            </div>
          </div>
          <div class="flex flex-col-reverse sm:flex-row gap-2 py-4">
            <div class="w-full">
              <SharedButton @click="handleBackClick" variants="outline"
                class="!text-secondary-600 !border-secondary-600">
                <SharedTypography tag="p" variant="body-small" label="Back" />
              </SharedButton>
            </div>
            <div class="w-full">
              <SharedButton :disabled="confirmButtonDisabled" type="primary" @click="handleConfirmClick">
                <SharedTypography v-show="!confirmButtonDisabled" tag="p" variant="body-small" type="primary"
                  label="Confirm" />
                <IconsLoader v-show="confirmButtonDisabled" class="text-white" />
              </SharedButton>
            </div>
          </div>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/swiper-bundle.css';

import useContactGroupComposable from '~/composables/contact/use.contact.group.composable'
import useGetCountryComposable from '~/composables/country/use.get.country.composable'
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce";
import type { SwiperClass } from 'swiper/react';
import type { DocumentUploadType } from '~/types/common/document.common';
import useContactUploadComposable from '~/composables/contact/use.contact.upload.composable';

const { getCountries, countries } = useGetCountryComposable()
const useContactGroup = useContactGroupComposable()
const { document, verifiedResults, verifyUploadFile, reset:UploadReset, uploadFile } = useContactUploadComposable()
const dialogStore = useDialogStore()
const { isDialogOpen, resetData } = storeToRefs(dialogStore)

const requestData = {
  type: 'contact' as DocumentUploadType
}

const swiperRef = ref<SwiperClass>()

resetData.value = () => {
  useContactGroup.reset()
  UploadReset()
}

const onSwiper = (swiperInstance: SwiperClass) => {
  swiperRef.value = swiperInstance
}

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

const handleNextClick = useDebounceFn(async () => {
  if (!useContactGroup.formRef.value) return
  
  await useContactGroup.formRef.value.validate(async (valid, fields) => {
    if (!valid) return;

    verifyUploadFile(async () => { swiperRef.value?.slideNext() })
  });
  
}, DEFAULT_DEBOUNCE_MS)

const handleConfirmClick = async () => {
  await useContactGroup.create(onSuccess)
  await uploadFile(useContactGroup.contactGroup.value.uid)
}

const handleBackClick = useDebounceFn(async () => {
  swiperRef.value?.slidePrev()
}, DEFAULT_DEBOUNCE_MS)

const handleCancelClick = () => {
  isDialogOpen.value = false
}

await getCountries()
</script>
