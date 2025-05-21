<template>
  <div>
    <swiper-container ref="swiperBasicRef" :allow-touch-move="false">
      <swiper-slide :key="`slide-basic-1`">
        <div class="mb-4">
          <SharedUpload v-model:file-list="document" :request-data="requestData" :limit="1"
            :remarks="$t('for_successful_import_of_supported_files') + ': .xlsx, .csv, .txt'" class="w-full"
            accept=".xlsx,.csv,.txt" />
        </div>

        <div class="flex flex-col-reverse sm:flex-row gap-2">
          <div class="w-full">
            <SharedButton @click="handleCancelClick" variants="outline"
              class="!text-secondary-600 !border-secondary-600">
              <SharedTypography tag="p" variant="body-small" :label="$t('cancel')" />
            </SharedButton>
          </div>
          <div class="w-full">
            <SharedButton :disabled="loading" :loading="loading" type="primary" @click="handleNextClick">
              <SharedTypography tag="p" variant="body-small" type="primary" :label="$t('next')" />
            </SharedButton>
          </div>
        </div>
      </swiper-slide>
      <swiper-slide :key="`slide-basic-2`">
        <div v-show="verifiedResults" class="h-full">
          <SharedContactVerification :verified-results="verifiedResults" />
          <div class="flex flex-col-reverse sm:flex-row gap-2 py-4">
            <div class="w-full">
              <SharedButton @click="handleBackClick" variants="outline"
                class="!text-secondary-600 !border-secondary-600">
                <SharedTypography tag="p" variant="body-small" :label="$t('back')" />
              </SharedButton>
            </div>
            <div class="w-full">
              <SharedButton :disabled="loading" :loading="loading" type="primary" @click="handleConfirmClick">
                <SharedTypography tag="p" variant="body-small" type="primary" :label="$t('confirm')" />
              </SharedButton>
            </div>
          </div>
        </div>
      </swiper-slide>
    </swiper-container>
  </div>
</template>

<script setup lang="ts">
import 'swiper/swiper-bundle.css';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import type { SwiperClass } from 'swiper/react';
import type { DocumentUploadType } from '~/types/common/document.common';
import useContactUploadComposable from '~/composables/contact/use.contact.upload.composable';

interface Props {
  groupUid: string
}

interface EmitEvents {
  (e: 'success'): void
}

const emit = defineEmits<EmitEvents>()
const { groupUid } = defineProps<Props>()

const { document, verifiedResults, verifyUploadFile, uploadFile } = useContactUploadComposable()
const dialogStore = useDialogStore()
const { isDialogOpen } = storeToRefs(dialogStore)
const loading = ref<boolean>(false)
const swiperBasicRef = ref(null)
const swiperForm = useSwiper(swiperBasicRef)

const requestData = {
  type: 'contact' as DocumentUploadType
}

const swiperRef = ref<SwiperClass>()

const onSwiper = (swiperInstance: SwiperClass) => {
  swiperRef.value = swiperInstance
}

const handleNextClick = useDebounceFn(async () => {
  loading.value = true
  await verifyUploadFile(async () => { swiperForm.next() })
  loading.value = false
}, DEFAULT_DEBOUNCE_MS)

const handleConfirmClick = async () => {
  loading.value = true
  await uploadFile(groupUid, () => emit('success'))
  loading.value = false
}

const handleBackClick = useDebounceFn(async () => {
  swiperForm.prev()
}, DEFAULT_DEBOUNCE_MS)

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>
