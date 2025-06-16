<template>
  <ClientOnly>
    <swiper-container ref="swiperBasicRef" :allow-touch-move="false">
      <swiper-slide :key="`slide-basic-1`">
        <ElForm :ref="useContactUpload.formRef" :model="useContactUpload.form" :rules="useContactUpload.formRules.value">
          <div class="grid grid-rows-[auto_auto_auto_auto_auto] gap-y-2">
            <ElFormItem prop="name">
              <SharedInput v-model="useContactUpload.form.value.name" :label="$t('group_contact_name')"
                :placeholder="$t('enter_your_group_contact_name')" />
            </ElFormItem>
            <ElFormItem prop="countryCodeUid">
              <SharedSelect
                v-model="useContactUpload.form.value.countryCodeUid"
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
                <el-switch v-model="useContactUpload.form.value.isActive" />
                <div>
                  <shared-typography tag="span" variant="body-small" class="text-slate-600"
                    :label="useContactUpload.form.value.isActive ? $t('active') : $t('inactive')" />
                </div>
              </div>
            </ElFormItem>

            <ElFormItem prop="document" class="h-[202px]">
              <SharedUpload 
                v-model:file-list="useContactUpload.form.value.document" 
                :request-data="requestData" 
                :limit="1"
                :remarks="$t('for_successful_import_of_supported_files') + ': .xlsx, .csv, .txt'" class="w-full"
                accept=".xlsx,.csv,.txt" 
              />
            </ElFormItem>

            <div class="flex flex-col-reverse md:flex-row gap-2">
              <div class="md:w-full">
                <SharedButton @click="handleCancelClick" variants="outline"
                  class="!text-secondary-600 !border-secondary-600">
                  <SharedTypography tag="p" variant="body-small" :label="$t('cancel')" />
                </SharedButton>
              </div>
              <div class="md:w-full">
                <ElFormItem>
                  <SharedButton :disabled="loading" :loading="loading" type="primary" @click="handleNextClick">
                    <SharedTypography tag="p" variant="body-small" type="primary" :label="$t('next')" />
                  </SharedButton>
                </ElFormItem>
              </div>
            </div>
          </div>
        </ElForm>
      </swiper-slide>
      <swiper-slide :key="`slide-basic-2`">
        <div v-show="useUploadVerify.verifiedResults.value" class="grid grid-rows-[auto_auto] gap-y-2">
          <div class="h-[472px]">
            <div class="bg-secondary-150 rounded-md p-4 space-y-4">
            <div v-for="(result, index) in useUploadVerify.verifiedResults.value" :key="index" class="flex justify-between">
              <SharedTypography tag="p" variant="body-small" :label="result.label" />
              <SharedTypography tag="p" variant="body-small" :label="String(result.value)" />
            </div>
          </div>
          </div>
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
        <!-- <div v-show="verifiedResults" class="h-[584px] flex flex-col justify-between">
          
        </div> -->
      </swiper-slide>
    </swiper-container>
  </ClientOnly>
</template>

<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import type { DocumentUploadType } from '~/types/common/document.common';
import useContactUploadComposable from '~/composables/contact/use.contact.upload.composable';
import { useCountryComposable } from '~/composables/country/use.country.composable';
import useUploadVerifyComposable from '~/composables/upload/use.upload.verify.composable';
import type { CreateVerifyFileDTO } from '~/types/dto/contact/contact.dto';

interface EmitEvents {
  (e: 'success'): void
}

const emit = defineEmits<EmitEvents>()

const useUploadVerify = useUploadVerifyComposable()
const { config } = useWebConfigStore()
const useContactUpload = useContactUploadComposable()
const dialogStore = useDialogStore()
const { isDialogOpen } = storeToRefs(dialogStore)
const swiperBasicRef = ref(null)
const swiperForm = useSwiper(swiperBasicRef)
const useCountry = useCountryComposable();
const selectLoading = ref<boolean>(false)

const loading = ref<boolean>(false)

const requestData = {
  type: 'contact' as DocumentUploadType
}

const countrySelectRemoteMethod = useDebounceFn(async (query: string) => {
  selectLoading.value = true;
  useCountry.query.value.q = query
  await useCountry.get(config?.brand_key as string);
  selectLoading.value = false;
}, DEFAULT_DEBOUNCE_MS);

const handleNextClick = useDebounceFn(async () => {
  loading.value = true
  if (!useContactUpload.formRef.value) return
  await useContactUpload.formRef.value.validate(async (valid, fields) => {
    if (!valid) return;

    const payload: CreateVerifyFileDTO = {
      //@ts-ignore
      filePath: useContactUpload.form.value.document[0].response.data[0].filePath,
      country_code_uid: useContactUpload.form.value.countryCodeUid,
      type: 'contact',
    }

    await useUploadVerify.verifyUploadFile(payload, async () => { swiperForm.next() })
  });
  loading.value = false
}, DEFAULT_DEBOUNCE_MS)

const handleConfirmClick = async () => {
  loading.value = true
  await useContactUpload.create()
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
