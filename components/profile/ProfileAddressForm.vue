<template>
  <div>
    <ElForm
      :ref="useUserAddress.formRef"
      :model="useUserAddress.form"
      :rules="useUserAddress.formRules.value"
      class="grid grid-cols-2 gap-y-1 gap-x-3"
    >
      <ElFormItem prop="company">
        <SharedInput
          v-model="useUserAddress.form.value.company"
          :label="$t('company')"
          :placeholder="$t('company')"
        />
      </ElFormItem>

      <ElFormItem prop="website">
        <SharedInput
          v-model="useUserAddress.form.value.website"
          :label="$t('website')"
          :placeholder="$t('website')"
        />
      </ElFormItem>

      <ElFormItem prop="taxNumber">
        <SharedInput
          v-model="useUserAddress.form.value.taxNumber"
          :label="$t('tax_number')"
          :placeholder="$t('tax_number')"
        />
      </ElFormItem>

      <ElFormItem prop="businessType">
        <SharedInput
          v-model="useUserAddress.form.value.businessType"
          :label="$t('profile.business_type')"
          :placeholder="$t('profile.business_type')"
        />
      </ElFormItem>

      <ElFormItem prop="address" class="col-span-2">
        <SharedInput
          v-model="useUserAddress.form.value.address"
          :label="$t('address')"
          :placeholder="$t('address')"
        />
      </ElFormItem>

      <ElFormItem prop="district">
        <SharedInput
          v-model="useUserAddress.form.value.district"
          :label="$t('district')"
          :placeholder="$t('district')"
        />
      </ElFormItem>

      <ElFormItem prop="province">
        <!-- <SharedInput 
          v-model="useUserAddress.form.value.province"
          label="Province"
          placeholder="Province" 
        /> -->

        <SharedSelect
          :items="PROVINCES_KH"
          label="Province"
          v-model="useUserAddress.form.value.province"
          placeholder="Province"
        />
      </ElFormItem>

      <ElFormItem prop="postalCode">
        <SharedInput
          v-model="useUserAddress.form.value.postalCode"
          :label="$t('post_code')"
          :placeholder="$t('post_code')"
        />
      </ElFormItem>

      <ElFormItem prop="country">
        <!-- <SharedInput
          v-model="useUserAddress.form.value.country" 
          label="Country"
          placeholder="Country" 
        /> -->

        <SharedSelect
          :items="
            countries.map((country) => ({
              label: country.name,
              value: country.name,
            }))
          "
          :label="$t('province')"
          v-model="useUserAddress.form.value.country"
          :placeholder="$t('province')"
        />
      </ElFormItem>

      <div class="flex flex-col-reverse md:flex-row gap-2 col-span-2">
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
              :disabled="loading"
              type="primary"
              @click="handleConfirmClick"
            >
              <div class="flex gap-3 items-center justify-center">
                <IconsLoader v-show="loading" class="text-white" />
                <SharedTypography
                  tag="p"
                  variant="body-small"
                  type="primary"
                  :label="$t('update_now')"
                />
              </div>
            </SharedButton>
          </ElFormItem>
        </div>
      </div>
    </ElForm>
  </div>
</template>

<script setup lang="ts">
import { useCountryComposable } from "~/composables/country/use.country.composable";
import useUserAddressComposable from "~/composables/user/use.user.address.composable";
import type { UserDTO } from "~/types/dto/user/user.dto";
import { PROVINCES_KH } from "~/utils/constants/province.constant";

interface Props {
  data: UserDTO | null;
}

interface EmitEvents {
  (e: "success"): void;
}

const emit = defineEmits<EmitEvents>();

const props = defineProps<Props>();
const dialogStore = useDialogStore();
const { isDialogOpen } = storeToRefs(dialogStore);
const useUserAddress = useUserAddressComposable();
const { countries } = await useCountryComposable();
const loading = ref<boolean>(false);

useUserAddress.setForm(props.data);

const handleConfirmClick = async () => {
  loading.value = true;
  await useUserAddress.update(() => emit("success"));
  loading.value = false;
};

const handleCancelClick = () => {
  isDialogOpen.value = false;
};
</script>

<style scoped></style>
