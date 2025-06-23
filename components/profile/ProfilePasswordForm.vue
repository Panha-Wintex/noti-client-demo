<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <ElForm
      :ref="useAuthPassword.formRef"
      :model="useAuthPassword.form.value.fields"
      :rules="useAuthPassword.form.value.rules"
      class="space-y-4"
    >
      <ElFormItem prop="oldPassword">
        <SharedInput
          v-model="useAuthPassword.form.value.fields.oldPassword"
          type="password"
          :label="$t('profile.old_password')"
          :placeholder="$t('profile.old_password')"
        />
      </ElFormItem>

      <ElFormItem prop="newPassword">
        <SharedInput
          v-model="useAuthPassword.form.value.fields.newPassword"
          type="password"
          :label="$t('profile.new_password')"
          :placeholder="$t('profile.new_password')"
        />
      </ElFormItem>

      <ElFormItem prop="confirmPassword">
        <SharedInput
          v-model="useAuthPassword.form.value.fields.confirmPassword"
          type="password"
          :label="$t('profile.passwords_must_match')"
          :placeholder="$t('profile.passwords_must_match')"
        />
      </ElFormItem>

      <div class="flex flex-col-reverse md:flex-row gap-2 col-span-2 pt-2">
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
              :disabled="confirmButtonDisabled"
              type="primary"
              @click="handleConfirmClick"
            >
              <SharedTypography
                v-show="!confirmButtonDisabled"
                tag="p"
                variant="body-small"
                type="primary"
                :label="$t('update_now')"
              />
              <IconsLoader v-show="confirmButtonDisabled" class="text-white" />
            </SharedButton>
          </ElFormItem>
        </div>
      </div>
    </ElForm>
    <div class="flex flex-col justify-start">
      <SharedTypography
        tag="h1"
        variant="body-extra-medium"
        weight="semibold"
        :label="$t('profile.password_rules')"
      />
      <SharedTypography
        tag="p"
        variant="body-medium"
        weight="medium"
        :label="$t('profile.make_sure_these_requirements_are_met')"
        class="mb-3"
      />

      <div class="space-y-2">
        <div
          v-for="rule in useAuthPassword.passwordRules.value"
          class="flex items-center gap-2"
        >
          <div>
            <IconsCheckMark
              :class="`${
                rule.isValid ? 'text-success' : 'text-secondary-500'
              } w-4 h-4`"
            />
          </div>
          <SharedTypography
            tag="p"
            variant="body-small"
            :label="rule.name"
            :class="`${rule.isValid ? 'text-success' : 'text-secondary-800'}`"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import useAuthPasswordComposable from "~/composables/auth/use.auth.password.composable";

const dialogStore = useDialogStore();
const { isDialogOpen } = storeToRefs(dialogStore);
const useAuthPassword = useAuthPasswordComposable();
const loading = ref<boolean>(false)

const confirmButtonDisabled = computed(() => {
  const disabled = useAuthPassword.status.value === "pending" ? true : false;
  return disabled;
});

const handleConfirmClick = async () => {
  loading.value = true
  await useAuthPassword.reset();
  loading.value = false
};

const handleCancelClick = () => {
  isDialogOpen.value = false;
};
</script>

<style scoped></style>
