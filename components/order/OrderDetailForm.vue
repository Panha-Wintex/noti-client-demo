<template>
  <div
    class="border-t-[1px] mt-6 pt-6 xl:mt-0 xl:pt-0 xl:border-t-0 xl:border-l-[1px] xl:ml-6 xl:pl-6 h-full"
  >
    <div class="flex flex-col xl:flex-row justify-between xl:gap-0 gap-3">
      <div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          weight="medium"
          :label="$t('order_details')"
        />
        <SharedTypography
          tag="p"
          variant="body-small"
          :label="$t('manage_personal_info')"
        />
      </div>
    </div>

    <form>
      <div class="border-b-[1px] pb-4">
        <SharedTypography
          tag="p"
          variant="body-medium"
          weight="medium"
          :label="$t('information')"
          class="py-4"
        />
        <div class="grid xl:grid-cols-2 gap-5">
          <SharedInput
            readonly
            :value="userInfo?.fullname"
            class="col-span-2"
            :label="$t('first_name')"
            :placeholder="$t('placeholder.first_name')"
          />
          <SharedInput
            readonly
            :value="userInfo?.address.tax_id"
            :label="$t('id_card_no')"
          />
          <SharedInput
            readonly
            :value="userInfo?.email"
            :label="$t('email')"
            :placeholder="$t('placeholder.email')"
          />
          <SharedPhoneInput
            readonly
            :disabled-country-selection="true"
            v-model:select-country-uid="countryUid"
            :value="userInfo?.phone"
            :label="$t('phone')"
            :placeholder="$t('phone')"
            :default-countries="[{...userInfo?.country_code}] as CountryDTO[]"
          />
          <SharedInput
            readonly
            :label="$t('home_office_phone')"
            placeholder="XXX XXX XXXX"
          />
        </div>
      </div>
      <div class="border-b-[1px] pb-4">
        <SharedTypography
          tag="p"
          variant="body-medium"
          weight="medium"
          :label="$t('address')"
          class="py-4"
        />
        <div class="grid xl:grid-cols-2 gap-5">
          <div class="xl:col-span-2">
            <SharedInput
              readonly
              :value="userInfo?.address.line_1"
              :label="$t('address')"
              :placeholder="$t('placeholder.address')"
            />
          </div>
          <SharedInput
            readonly
            :value="userInfo?.address.province"
            :label="$t('province')"
            :placeholder="$t('placeholder.select')"
          />
          <SharedInput
            readonly
            :value="userInfo?.address.district"
            :label="$t('district')"
            :placeholder="$t('placeholder.select')"
          />
          <SharedInput
            readonly
            :value="userInfo?.address.province"
            :label="$t('city')"
            :placeholder="$t('placeholder.select')"
          />
          <SharedInput
            readonly
            :value="userInfo?.address.postal_code"
            :label="$t('postal_code')"
            :placeholder="$t('placeholder.select')"
          />
        </div>
      </div>
      <div class="flex justify-between pt-4">
        <ElButton class="!h-[44px]" @click="handleCancelClick">
          <SharedTypography
            tag="p"
            variant="body-small"
            :label="$t('cancel')"
          />
        </ElButton>
        <ElButton
          type="primary"
          @click="handlePurchaseClick"
          class="!bg-primary-400 !h-[44px]"
        >
          <div class="flex gap-1 items-center">
            <SharedTypography
              tag="p"
              variant="body-small"
              :label="$t('purchase')"
            />
            <IconsLongRightArrow />
          </div>
        </ElButton>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import usePlanRedeemComposable from "~/composables/plan-redeem/use.plan-redeem.composable";
import ShoppingCart from "../icons/ShoppingCart.vue";
import useUserComposable from "~/composables/user/use.user.composable";
import Profile from "../icons/Profile.vue";
import type { CountryDTO } from "~/types/dto/country/country.dto";

const profileStore = useProfileStore();
const { userInfo } = storeToRefs(profileStore);
const countryUid = ref<string>(userInfo.value?.country_code_uid as string)
const usePlanRedeem = usePlanRedeemComposable();
const alertDialogStore = useAlertDialogStore();
const {
  isAlertDialogOpen,
  header,
  description,
  onConfirm,
  confirmBtnLabel,
} = storeToRefs(alertDialogStore);
const dialogStore = useDialogStore();
const dialog = storeToRefs(dialogStore);
const route = useRoute();
const router = useRouter();
const { get, user } = useUserComposable();
const localePath = useLocalePath();
usePlanRedeem.uid.value = route.query["plan-uid"] as string;

const { t } = useI18n();

const onUpdateSuccess = async () => {
  dialog.isDialogOpen.value = false;
  await get();
  userInfo.value = user.value;
  router.push(localePath(`/cart?plan-uid=${usePlanRedeem.uid.value}`));
};

if (
  !userInfo.value?.address ||
  Object.entries(userInfo.value.address).some(
    ([key, value]) => key !== "website" && !value && key !== "line_2"
  )
) {
  router.push(localePath("/profile"));
  
  dialog.height.value = '564px'
  dialog.loading.value = true
  dialog.isDialogOpen.value = true;
  dialog.isEdit.value = true;

  dialog.header.value.title = "Edit Profile";
  dialog.header.value.icon = Profile;
  dialog.header.value.color = "warning";

  const module = await import("~/components/profile/ProfileAddressForm.vue");

  dialog.componentProps.value = {
    data: null,
    onSuccess: onUpdateSuccess,
  }

  dialog.body.value = module.default

  dialog.loading.value = false
}

const handlePurchaseClick = async () => {
  header.value.icon = ShoppingCart;
  header.value.title = t("purchase");
  description.value = t("notification.are_you_sure_to_purchase_this_plan");

  isAlertDialogOpen.value = true;
  confirmBtnLabel.value = "Confirm";
  onConfirm.value = async () =>
    await usePlanRedeem.create(async (invoiceId) => {
      await router.push(localePath(`/order/${invoiceId}`));
    });
};

const handleCancelClick = () => {
  router.push(localePath("/subscriptions"));
};
</script>

<style scoped></style>
