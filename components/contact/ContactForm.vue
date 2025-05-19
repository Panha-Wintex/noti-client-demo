<template>
  <div>
    <ElForm
      :ref="useContact.formRef"
      :model="useContact.form"
      :rules="useContact.formRules.value"
      class="space-y-5"
    >
      <ElFormItem prop="phone">
        <SharedInput
          v-model="useContact.form.value.phone"
          :label="t('phone')"
          :placeholder="t('phone_number')"
        />
      </ElFormItem>

      <ElFormItem prop="status">
        <div class="flex gap-2 items-center">
          <el-switch v-model="useContact.form.value.isActive" />
          <div>
            <shared-typography
              tag="span"
              variant="body-small"
              class="text-slate-600"
              :label="
                useContact.form.value.isActive ? $t('active') : $t('inactive')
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
              :label="t('cancel')"
            />
          </SharedButton>
        </div>
        <div class="md:w-full">
          <ElFormItem>
            <SharedButton
              :disabled="loading"
              :loading="loading"
              type="primary"
              @click="handleConfirmClick"
            >
              <SharedTypography
                tag="p"
                variant="body-small"
                type="primary"
                :label="`${data?.uid ? t('update_now') : t('create_now')}`"
              />
            </SharedButton>
          </ElFormItem>
        </div>
      </div>
    </ElForm>
  </div>
</template>

<script setup lang="ts">
import useContactComposable from "~/composables/contact/use.contact.composable";
import type { ContactDTO } from "~/types/dto/contact/contact.dto";

interface Props {
  data?: ContactDTO;
  groupUid: string;
}

interface EmitEvents {
  (e: "success"): void;
}

const emit = defineEmits<EmitEvents>();
const { data, groupUid } = defineProps<Props>();

const useContact = useContactComposable();
const dialogStore = useDialogStore();
const { isDialogOpen } = storeToRefs(dialogStore);
const loading = ref<boolean>(false);

if (data?.uid) {
  useContact.setForm(data);
}

const handleConfirmClick = async () => {
  loading.value = false;
  data?.uid
    ? await useContact.update(data.uid, groupUid, () => emit("success"))
    : await useContact.create(groupUid, () => emit("success"));
  loading.value = true;
};

const handleCancelClick = () => {
  isDialogOpen.value = false;
};

const { t } = useI18n();
</script>
