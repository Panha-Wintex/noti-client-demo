<template>
  <div>
    <ElForm
      :ref="useSending.formRef"
      :model="useSending.form"
      :rules="useSending.formRules.value"
      class="space-y-5"
    >
      <ElFormItem prop="sender">
        <SharedInput
          :readonly="preview"
          v-model="useSending.form.value.sender"
          :label="$t('sender')"
          :placeholder="$t('sender')"
        />
      </ElFormItem>

      <ElFormItem prop="company">
        <SharedInput
          :readonly="preview"
          v-model="useSending.form.value.company"
          :label="$t('company')"
          :placeholder="$t('company')"
        />
      </ElFormItem>

      <ElFormItem prop="category">
        <SharedSelect
          :disabled="preview"
          :items="SENDER_CATEGORIES"
          v-model="useSending.form.value.category"
          :label="$t('sending.category')"
          placeholder="Category"
        />
      </ElFormItem>

      <div>
        <label>
          <SharedTypography
            tag="p"
            variant="body-small"
            :label="$t('evidence_of_requesting_the_sender')"
          />
        </label>
        <el-radio-group
          class="flex flex-col !items-start !w-full"
          v-model="useSending.form.value.enabledUrl"
        >
          <!-- works when >=2.6.0, recommended ✔️ not work when <2.6.0 ❌ -->
          <el-radio :value="false" :disabled="preview">{{ $t("company_document") }}</el-radio>
          <div v-show="!useSending.form.value.enabledUrl" class="w-full">
            <ElFormItem prop="document">
              <SharedUpload
                :disabled="preview"
                v-model:file-list="useSending.form.value.document"
                :file-url="useSending.form.value?.documentUrl ?? ''"
                :limit="1"
                class="w-full"
                accept=".pdf,.docx,.doc,.xlsx,.xls,.jpg,.png,.jpeg"
              />
            </ElFormItem>
          </div>
          <!-- works when <2.6.0, deprecated act as value when >=3.0.0 -->
          <el-radio :value="true" :disabled="preview">{{ $t("company_url") }}</el-radio>
          <div v-show="useSending.form.value.enabledUrl" class="w-full">
            <ElFormItem prop="companyLink">
              <SharedInput
                :readonly="isReadonly"
                v-model="useSending.form.value.companyLink"
                placeholder="url"
                class="w-full"
              />
            </ElFormItem>
          </div>
        </el-radio-group>
      </div>

      <div>
        <label>
          <SharedTypography
            tag="p"
            variant="body-small"
            :label="$t('example')"
          />
        </label>
        <ElFormItem prop="example">
          <ElInput
            :readonly="preview"
            v-model="useSending.form.value.example"
            type="textarea"
            :rows="3"
            :placeholder="$t('sms.enter_a_message')"
          />
        </ElFormItem>
      </div>

      <div v-if="!preview" class="flex flex-col-reverse md:flex-row gap-2">
        <div class="md:w-full">
          <SharedButton @click="handleCancelClick" variants="outline" class="!text-secondary-600 !border-secondary-600">
            <SharedTypography  tag="p" variant="body-small" :label="$t('cancel')" />

          </SharedButton>
        </div>
        <div class="md:w-full">
          <ElFormItem>
            <SharedButton :disabled="loading" :loading="loading" type="primary" @click="handleConfirmClick">
              <SharedTypography tag="p" variant="body-small" type="primary" :label="data?.uid ? $t('update_now') : $t('create_now')"/>
            </SharedButton>
          </ElFormItem>
        </div>
      </div>
    </ElForm>
  </div>
</template>

<script setup lang="ts">
import useSendingComposable from "~/composables/sending/use.sending.composable";
import type { SenderDTO } from "~/types/dto/sending/sender.dto";
import { SENDER_CATEGORIES } from "~/utils/constants/sender.constant";

interface Props {
  data?: SenderDTO;
  preview?: boolean;
}

interface EmitEvents {
  (e: "success"): void;
}

const emit = defineEmits<EmitEvents>();
const { data, preview } = defineProps<Props>();

const useSending = useSendingComposable();
const dialogStore = useDialogStore();
const { isDialogOpen } = storeToRefs(dialogStore);
const loading = ref<boolean>(false);
const isReadonly = preview 

if (data) {
  useSending.sender.value = data;
  useSending.setForm(data);
  useSending.form.value.enabledUrl = data?.document ? false : true;
}

const handleConfirmClick = async () => {
  loading.value = true
  data?.uid
    ? await useSending.update(data?.uid, () => emit("success"))
    : await useSending.create(() => emit("success"));
  loading.value = false
};

const handleCancelClick = () => {
  isDialogOpen.value = false;
};

watch(
  () => useSending.form.value.enabledUrl,
  () => {
    if (useSending.form.value.enabledUrl) {
      useSending.form.value.companyLink = useSending.sender.value.url_link_text;

      useSending.form.value.document = [];
      useSending.form.value.documentUrl = null;
      useSending.form.value.documentPath = null;
    } else {
      useSending.form.value.companyLink = null;

      useSending.form.value.documentUrl = useSending.sender.value.document;
      useSending.form.value.documentPath =
        useSending.sender.value.document_path;
    }
  },
  { deep: true, immediate: true }
);
</script>
