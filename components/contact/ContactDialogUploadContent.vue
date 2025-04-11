<template>
  <div>
    <swiper @swiper="onSwiper" :allow-touch-move="false">
      <!-- Step 1 -->
      <swiper-slide>
        <SharedUpload v-model:file-list="document" :request-data="requestData" :limit="1"
          remarks='For successful import of supported files: .xlsx, .csv, .txt' class="w-full"
          accept=".xlsx,.csv,.txt" />

        <div class="flex flex-col-reverse sm:flex-row gap-2">
          <div class="w-full">
            <SharedButton @click="handleCancelClick" variants="outline"
              class="!text-secondary-600 !border-secondary-600">
              <SharedTypography tag="p" variant="body-small" label="Cancel" />
            </SharedButton>
          </div>
          <div class="w-full">
            <SharedButton :disabled="confirmButtonDisabled" type="primary" @click="handleNextClick">
              <SharedTypography v-show="!confirmButtonDisabled" tag="p" variant="body-small" type="primary"
                label="Next" />
              <IconsLoader v-show="confirmButtonDisabled" class="text-white" />
            </SharedButton>
          </div>
        </div>
      </swiper-slide>

      <!-- Step 2 -->
      <swiper-slide>
        <div v-show="verifiedResults" class="h-full">
          <div class="bg-secondary-150 rounded-md p-4 space-y-4 flex-grow">
            <div v-for="(result, index) in verifiedResults" :key="index"
              class="flex justify-between">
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
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce";
import type { SwiperClass } from 'swiper/react';
import type { DocumentUploadType } from '~/types/common/document.common';
import useContactComposable from '~/composables/contact/use.contact.composable';
import useContactUploadComposable from '~/composables/contact/use.contact.upload.composable';

const useContact = useContactComposable()
const {document, verifiedResults, verifyUploadFile, uploadFile, reset} = useContactUploadComposable()
const dialogStore = useDialogStore()
const { isDialogOpen, resetData } = storeToRefs(dialogStore)

resetData.value = reset

const requestData = {
  type: 'contact' as DocumentUploadType
}

const swiperRef = ref<SwiperClass>()

const onSwiper = (swiperInstance: SwiperClass) => {
  swiperRef.value = swiperInstance
}

const confirmButtonDisabled = computed(() => {
  const disabled = useContact.status.value === 'pending' ? true : false
  return disabled
})

const onSuccess = async () => {
  await useContact.get()
  isDialogOpen.value = false
}

const handleNextClick = useDebounceFn(async () => {
  verifyUploadFile(async () => { swiperRef.value?.slideNext() })
}, DEFAULT_DEBOUNCE_MS)

const handleConfirmClick = async () => {
  await uploadFile(useContact.groupUid.value, onSuccess)
}

const handleBackClick = useDebounceFn(async () => {
  swiperRef.value?.slidePrev()
}, DEFAULT_DEBOUNCE_MS)

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>
