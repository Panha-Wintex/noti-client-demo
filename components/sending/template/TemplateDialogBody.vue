<template>
  <div>
    <ElForm :ref="useTemplate.formRef" :model="useTemplate.form" :rules="useTemplate.formRules.value" class="space-y-5">
      <ElFormItem prop="name">
        <SharedInput v-model="useTemplate.form.value.name" label="Template Name" placeholder="Name" />
      </ElFormItem>

      <ElFormItem prop="message">
        <div class="w-full flex justify-between">
          <div><SharedTypography tag="p" variant="body-small" label="Message" /></div>
          <div>
            <SharedTypography tag="p" variant="body-small" :label="`${useTemplate.form.value.message.length}/${useTemplate.maxMessageLength.value}`" />
          </div>
        </div>
        <ElInput 
          v-model="useTemplate.form.value.message" 
          type="textarea"
          :rows="4"
          :maxlength="useTemplate.maxMessageLength.value"
          placeholder="Message..." 
        />
      </ElFormItem>

      <ElFormItem prop="status">
        <div class="flex gap-2 items-center">
          <el-switch 
            v-model="useTemplate.form.value.status" 
          />
          <div>
            <shared-typography
              tag="span"
              variant="body-small"
              class="text-slate-600 dark:text-white"
              :label="useTemplate.form.value.status === true ? 'Active' : 'Inactive'"
            />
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
            <SharedButton type="primary" :disabled="confirmButtonDisabled" @click="handleConfirmClick">
              <SharedTypography v-show="!confirmButtonDisabled" tag="p" variant="body-small" type="primary"
                :label="`${isEdit ? 'Update Now' : 'Create Now'}`" />
              <IconsLoader v-show="confirmButtonDisabled" class="text-white"/>
            </SharedButton>
          </ElFormItem>
        </div>
      </div>
    </ElForm>
  </div>
</template>

<script setup lang="ts">
import useTemplateComposable from '~/composables/template/use.template.composable'
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce';

const useTemplate = useTemplateComposable()
const dialogStore = useDialogStore()
const { isDialogOpen, resetData, isEdit } = storeToRefs(dialogStore)

//assign to store resetDate to allow the store to reset data globally
resetData.value = useTemplate.reset

const confirmButtonDisabled = computed(() => {
  const disabled = useTemplate.status.value === 'pending' ? true : false
  return disabled
})

const handleConfirmClick = useDebounceFn(async () => {
  const onSuccess = async() => {
    await useTemplate.get()
    isDialogOpen.value = false
  }

  isEdit.value
    ? await useTemplate.update(useTemplate.template.value.uid, onSuccess)
    : await useTemplate.create(onSuccess)

  if(useTemplate.status.value !== 'completed'){
    return
  }
}, DEFAULT_DEBOUNCE_MS)

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>

<style scoped></style>