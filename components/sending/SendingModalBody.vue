<template>
  <div>
    <ElForm 
      :ref="useCreateSending.formRef" 
      :model="useCreateSending.form" 
      :rules="useCreateSending.formRules.value" 
      class="space-y-5"
    >
      <ElFormItem prop="sender">
        <SharedInput v-model="useCreateSending.form.value.sender" label="Sender" placeholder="Sender"/>
      </ElFormItem>

      <ElFormItem prop="company">
        <SharedInput v-model="useCreateSending.form.value.company" label="Company" placeholder="Company"/>
      </ElFormItem>

      <ElFormItem prop="category">
        <SharedSelect 
          :items="SENDER_CATEGORIES" 
          v-model="useCreateSending.form.value.category" 
          label="Category" 
          placeholder="Category"
        />
      </ElFormItem>
      
      <div>
        <label>
          <SharedTypography tag="p" variant="body-small" label="Evidence of requesting the sender"/>
        </label>
        <el-radio-group class="flex flex-col !items-start !w-full" v-model="evidence">
          <!-- works when >=2.6.0, recommended ✔️ not work when <2.6.0 ❌ -->
          <el-radio value="document">Company documents</el-radio>
            <div v-show="evidence === 'document'" class="w-full">
              <ElFormItem prop="document">
                <SharedUpload 
                  v-model:file-list="useCreateSending.form.value.document"
                  :limit="1"
                />
              </ElFormItem>
            </div>
          <!-- works when <2.6.0, deprecated act as value when >=3.0.0 -->
          <el-radio value="url">Company url</el-radio>
          <div v-show="evidence === 'url'" class="w-full">
            <ElFormItem prop="companyUrl">
              <SharedInput v-model="useCreateSending.form.value.companyLink"  placeholder="url" class="w-full"/>
            </ElFormItem>
          </div>
        </el-radio-group>
        
      </div>
      
      <div>
        <label>Text Snippet</label>
        <ElFormItem prop="snippet">
          <ElInput
            v-model="useCreateSending.form.value.example"
            type="textarea"
            :rows="3"
            placeholder="Enter a message..."
          />
        </ElFormItem>
      </div>
      

      <div class="flex flex-col-reverse md:flex-row gap-2">
          <div class="md:w-full">
            <SharedButton @click="handleCancelClick" variants="outline" class="!text-secondary-600 !border-secondary-600">
            <SharedTypography tag="p" variant="body-small" label="Cancel"/>
          </SharedButton>
          </div>
          <div class="md:w-full">
            <ElFormItem>
              <SharedButton type="primary" @click="useCreateSending.createSender()">
                <SharedTypography tag="p" variant="body-small" type="primary" label="Create Now"/>
              </SharedButton>
            </ElFormItem>
          </div>
       </div>
    </ElForm>
  </div>
</template>

<script setup lang="ts">
import useCreateSendingComposable from '~/composables/sending/use.create.sending.composable'
import { SENDER_CATEGORIES } from '~/utils/constants/sender.constant'

const useCreateSending = useCreateSendingComposable()
const { isModalOpen } = storeToRefs(useModalStore())
const evidence = ref('url')

const handleCancelClick = () => {
  isModalOpen.value = false
}



</script>

<style scoped>

</style>