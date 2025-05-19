<template>
  <div>
    <ElForm
      :ref="useTemplate.formRef"
      :model="useTemplate.form"
      :rules="useTemplate.formRules.value"
      class="space-y-5"
    >
      <ElFormItem prop="name">
        <SharedInput
          v-model="useTemplate.form.value.name"
          :label="$t('sending.template_name')"
          :placeholder="$t('sms.name')"
        />
      </ElFormItem>

      <ElFormItem prop="message">
        <div class="w-full flex justify-between">
          <div>
            <SharedTypography tag="p" variant="body-small" :label="$t('sending.message')" />
          </div>
          <SharedTypography
            tag="p"
            variant="body-small"
            class="text-secondary-600"
            :label="`${messageCount.remaining} ${$t('remaining')} | ${messageCount.messages} ${$t('credit')}`"
          />
        </div>
        <ElInput
          v-model="useTemplate.form.value.message"
          type="textarea"
          :rows="4"
          placeholder="Message..."
        />
      </ElFormItem>

      <ElFormItem prop="status">
        <div class="flex gap-2 items-center">
          <el-switch v-model="useTemplate.form.value.status" />
          <div>
            <shared-typography
              tag="span"
              variant="body-small"
              class="text-slate-600"
              :label="
                useTemplate.form.value.status === true
                  ? $t('active')
                  : $t('inactive')
              "
            />
          </div>
        </div>
      </ElFormItem>

      <div class="flex flex-col-reverse md:flex-row gap-2">
        <div class="md:w-full">
          <SharedButton
            @click="handleCancelClick"
            variants="outline"
            class="!text-secondary-600 !border-secondary-600"
          >
            <SharedTypography
              tag="p"
              variant="body-small"
              :label="$t('cancel')"
            />
          </SharedButton>
        </div>
        <div class="md:w-full">
          <ElFormItem>
            <SharedButton
              type="primary"
              :loading="loading"
              :disabled="loading"
              @click="handleConfirmClick"
            >
              <SharedTypography
                tag="p"
                variant="body-small"
                type="primary"
                :label="`${data?.uid ? $t('update_now') : $t('create_now')}`"
              />
            </SharedButton>
          </ElFormItem>
        </div>
      </div>
    </ElForm>
  </div>
</template>

<script setup lang="ts">
import useTemplateComposable from "~/composables/template/use.template.composable";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import type { TemplateDTO } from "~/types/dto/template/template.dto";
import { SmsCounter } from "~/helpers/sms";

interface Props {
  data?: TemplateDTO;
}

interface EmitEvents {
  (e: "success"): void;
}

const emit = defineEmits<EmitEvents>();
const { data } = defineProps<Props>();

const useTemplate = useTemplateComposable();
const dialogStore = useDialogStore();
const { isDialogOpen } = storeToRefs(dialogStore);
const { count } = SmsCounter;
const loading = ref<boolean>(false);

if (data?.uid) {
  useTemplate.setForm(data);
}

const messageCount = computed(() => count(useTemplate.form.value.message));

const handleConfirmClick = useDebounceFn(async () => {
  loading.value = true;
  data?.uid
    ? await useTemplate.update(data.uid, () => emit("success"))
    : await useTemplate.create(() => emit("success"));
  loading.value = false;
}, DEFAULT_DEBOUNCE_MS);

const handleCancelClick = () => {
  isDialogOpen.value = false;
};
</script>
