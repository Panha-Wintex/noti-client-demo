<template>
  <div>
    <swiper-container ref="swiperBasicRef" :allow-touch-move="false">
      <swiper-slide :key="`slide-basic-1`">
        <div class="mb-4">

          <ElForm :ref="useContactUpload.formRef" :model="useContactUpload.form" :rules="useContactUpload.formRules.value"
            class="space-y-4 mb-4">
            <ElFormItem prop="document">
              <SharedUpload v-model:file-list="useContactUpload.form.value.document" :request-data="requestData"
                :limit="1" :remarks="$t('for_successful_import_of_supported_files') + ': .xlsx, .csv, .txt'"
                class="w-full" accept=".xlsx,.csv,.txt" />
            </ElFormItem>
          </ElForm>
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
import type { DocumentUploadType } from '~/types/common/document.common';
import useContactUploadComposable from '~/composables/contact/use.contact.upload.composable';
import useUploadVerifyComposable from "~/composables/upload/use.upload.verify.composable";
import type { CreateVerifyFileDTO } from '~/types/dto/contact/contact.dto';

interface Props {
  groupUid: string
  countryCodeUid: string
}

interface EmitEvents {
  (e: 'success'): void
}

const emit = defineEmits<EmitEvents>()
const { groupUid, countryCodeUid } = defineProps<Props>()

const useContactUpload = useContactUploadComposable()
const { verifyUploadFile, verifiedResults } = useUploadVerifyComposable();
const dialogStore = useDialogStore()
const { isDialogOpen } = storeToRefs(dialogStore)
const loading = ref<boolean>(false)
const swiperBasicRef = ref(null)
const swiperForm = useSwiper(swiperBasicRef)

const requestData = {
  type: 'contact' as DocumentUploadType
}

const handleNextClick = useDebounceFn(async () => {
  if (!useContactUpload.formRef.value) return;

  await useContactUpload.formRef.value.validate(async (valid, fields) => {
    if (!valid) {
      return;
    }

    loading.value = true
    const payload: CreateVerifyFileDTO = {
      //@ts-ignore
      filePath: useContactUpload.form.value.document[0].response.data[0].filePath as string,
      type: 'contact',
      country_code_uid: countryCodeUid
    }

    await verifyUploadFile(payload, async () => { swiperForm.next() })
    loading.value = false
  })
  
}, DEFAULT_DEBOUNCE_MS)

const handleConfirmClick = async () => {
  loading.value = true
  useContactUpload.contactGroup.value.uid = groupUid
  await useContactUpload.uploadFile(() => emit('success'))
  loading.value = false
}

const handleBackClick = useDebounceFn(async () => {
  swiperForm.prev()
}, DEFAULT_DEBOUNCE_MS)

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>
