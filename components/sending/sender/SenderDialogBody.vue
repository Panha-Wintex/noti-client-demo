<template>
  <div>
    <ElForm :ref="useSending.formRef" :model="useSending.form" :rules="useSending.formRules.value" class="space-y-5">
      <ElFormItem prop="sender">
        <SharedInput v-model="useSending.form.value.sender" label="Sender" placeholder="Sender" />
      </ElFormItem>

      <ElFormItem prop="company">
        <SharedInput v-model="useSending.form.value.company" label="Company" placeholder="Company" />
      </ElFormItem>

      <ElFormItem prop="category">
        <SharedSelect :items="SENDER_CATEGORIES" v-model="useSending.form.value.category" label="Category"
          placeholder="Category" />
      </ElFormItem>

      <div>
        <label>
          <SharedTypography tag="p" variant="body-small" label="Evidence of requesting the sender" />
        </label>
        <el-radio-group class="flex flex-col !items-start !w-full" v-model="evidence">
          <!-- works when >=2.6.0, recommended ✔️ not work when <2.6.0 ❌ -->
          <el-radio value="document">Company documents</el-radio>
          <div v-show="evidence === 'document'" class="w-full">
            <ElFormItem prop="document">
              <SharedUpload v-model:file-list="useSending.form.value.document" :limit="1" class="w-full" />
            </ElFormItem>
          </div>
          <!-- works when <2.6.0, deprecated act as value when >=3.0.0 -->
          <el-radio value="url">Company url</el-radio>
          <div v-show="evidence === 'url'" class="w-full">
            <ElFormItem prop="companyUrl">
              <SharedInput v-model="useSending.form.value.companyLink" placeholder="url" class="w-full" />
            </ElFormItem>
          </div>
        </el-radio-group>

      </div>

      <div>
        <label>
          <SharedTypography tag="p" variant="body-small" label="Example" />
        </label>
        <ElFormItem prop="snippet">
          <ElInput v-model="useSending.form.value.example" type="textarea" :rows="3" placeholder="Enter a message..." />
        </ElFormItem>
      </div>


      <div class="flex flex-col-reverse md:flex-row gap-2">
        <div class="md:w-full">
          <SharedButton @click="handleCancelClick" variants="outline" class="!text-secondary-600 !border-secondary-600">
            <SharedTypography  tag="p" variant="body-small" label="Cancel" />

          </SharedButton>
        </div>
        <div class="md:w-full">
          <ElFormItem>
            <SharedButton :disabled="confirmButtonDisabled" type="primary" @click="handleConfirmClick">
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
import useSendingComposable from '~/composables/sending/use.sending.composable'
import { SENDER_CATEGORIES } from '~/utils/constants/sender.constant'

const useSending = useSendingComposable()
const dialogStore = useDialogStore()
const { isDialogOpen, resetData, isEdit } = storeToRefs(dialogStore)
const evidence = ref('url')

resetData.value = useSending.reset

const confirmButtonDisabled = computed(() => {
  const disabled = useSending.status.value === 'pending' ? true : false
  return disabled
})

const handleConfirmClick = async () => {
  const onSuccess = async() => {
    await useSending.get()
    isDialogOpen.value = false
  }

  isEdit.value
    ? await useSending.update(useSending.sender.value.uid, onSuccess)
    : await useSending.create(onSuccess)

  if(useSending.status.value !== 'completed'){
    return
  }
}

const handleCancelClick = () => {
  isDialogOpen.value = false
}

</script>