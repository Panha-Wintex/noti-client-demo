<template>
  <div @click="useDialog.toggleDialog()">
    <slot />
  </div>
  <el-dialog
    v-model="useDialog.isDialogActive.value"
    append-to-body
    style="border-radius: 10px; max-width: 640px; width: 90%"
  >
    <template #header>
      <div class="flex flex-col gap-4">
        <div class="flex flex-col gap-2">
          <shared-typography
            tag="span"
            variant="body-extra-medium"
            weight="semibold"
            :label="$t('add_subaccount')"
            class="text-slate-600 dark:text-secondary-450"
          />
          <shared-typography
            tag="span"
            variant="body-small"
            weight="normal"
            :label="$t('add_subaccount_description')"
            class="text-secondary-800 dark:text-secondary-450"
          />
        </div>
      </div>
    </template>
    <el-form class="space-y-2 pt-2 px-2">
      <!-- Full Name -->
      <ElFormItem prop="Full Name">
        <SharedInput
          v-model="useCreateSubaccount.form.value.fullName"
          :label="$t('full_name')"
          :placeholder="$t('full_name_placeholder')"
        />
      </ElFormItem>

      <!-- Email -->
      <ElFormItem prop="email">
        <SharedInput
          v-model="useCreateSubaccount.form.value.email"
          :label="$t('email')"
          :placeholder="$t('email_placeholder')"
        />
      </ElFormItem>

      <div class="grid grid-cols-2 gap-x-2">
        <!-- Password -->
        <ElFormItem prop="password">
          <SharedInput
            v-model="useCreateSubaccount.form.value.password"
            type="password"
            :label="$t('password')"
            :placeholder="$t('password')"
          />
        </ElFormItem>

        <!-- confirmPassword -->
        <ElFormItem prop="confirmPassword">
          <SharedInput
            v-model="useCreateSubaccount.form.value.confirmPassword"
            type="password"
            :label="$t('confirm_password')"
            :placeholder="$t('confirm_password')"
          />
        </ElFormItem>
      </div>

      <!-- group_name -->
      <ElFormItem prop="group">
        <SharedInput
          v-model="useCreateSubaccount.form.value.group_name"
          :label="$t('group')"
          :placeholder="$t('group_placeholder')"
        />
      </ElFormItem>

      <!-- Phone Number -->
      <ElFormItem prop="receiver">
        <SharedPhoneInput
          v-model:uid="useCreateSubaccount.form.value.country_code_uid"
          v-model="useCreateSubaccount.form.value.phone"
          :label="$t('receiver')"
          placeholder="0XXXXXXXXXX, 855XXXXXXXX"
          @keydown="handlePhoneKeydown"
        />
      </ElFormItem>
    </el-form>
    <div class="mx-4 mt-4 flex items-center gap-2">
      <el-button
        type="default"
        @click="
          () => {
            useDialog.toggleDialog();
          }
        "
        class="w-full"
        size="large"
      >
        <shared-typography
          tag="span"
          variant="body-medium"
          weight="semibold"
          :label="$t('cancel')"
        />
      </el-button>
      <el-button
        type="primary"
        class="w-full"
        size="large"
        :loading="useCreateSubaccount.status.value === 'loading'"
        @click="
          useCreateSubaccount.create(async () => {
            useDialog.toggleDialog();
            onCreateSuccess();
          })
        "
      >
        <shared-typography
          tag="span"
          variant="body-medium"
          weight="semibold"
          :label="$t('confirm')"
        />
      </el-button>
    </div>
  </el-dialog>
</template>

<script lang="ts" setup>
import useDialogComposable from "~/composables/shared/use-dialog";
import useCreateSubaccountComposable from "~/composables/subaccount/use.create.subaccount.composable";
import { MAXIMUM_RECEIVER } from "~/utils/constants/sms.constant";

defineProps({
  onCreateSuccess: {
    type: Function,
    default: () => {},
  },
});

const emit = defineEmits(["cancel"]);
const delimiterPattern = /[,|. ]/;

const useDialog = useDialogComposable();
const useCreateSubaccount = useCreateSubaccountComposable();
useCreateSubaccount.form.value.type = "PEOPLE";

watch(useDialog.isDialogActive, () => {
  useCreateSubaccount.resetForm();
});

//prevent user to input more delimiter if exceeded maximum receiver
const handlePhoneKeydown = (e: KeyboardEvent) => {
  const value = useCreateSubaccount.form.value.phone || "";
  const parts = value.split(/[,|. ]+/).filter((p) => p.trim().length > 0);

  const isDelimiter = delimiterPattern.test(e.key);

  if (parts.length >= MAXIMUM_RECEIVER && isDelimiter) {
    e.preventDefault();
  }
};
</script>
