<template>
  <div
    class="border-t-[1px] mt-6 pt-6 lg:mt-0 lg:pt-0 lg:border-t-0 lg:border-l-[1px] lg:ml-6 lg:pl-6 h-full"
  >
    <div class="flex flex-col lg:flex-row justify-between lg:gap-0 gap-3">
      <div>
        <SharedTypography
          tag="p"
          variant="body-medium"
          weight="medium"
          label="Order Details"
        />
        <SharedTypography
          tag="p"
          variant="body-small"
          label="Manage your personal information"
        />
      </div>
    </div>

    <form>
      <div class="border-b-[1px] pb-4">
        <SharedTypography
          tag="p"
          variant="body-medium"
          weight="medium"
          label="Information"
          class="py-4"
        />
        <div class="grid lg:grid-cols-2 gap-5">
          <SharedInput
            readonly
            :value="profile?.fullname"
            class="col-span-2"
            label="First name"
            placeholder="your first name"
          />
          <SharedInput
            readonly
            :value="profile?.address.tax_id"
            label="ID Card No"
          />
          <SharedInput
            readonly
            :value="profile?.email"
            label="E-mail"
            placeholder="sample@email.com"
          />
          <SharedPhoneInput
            readonly
            :disabled-country-selection="true"
            :value="profile?.phone"
            label="Phone Number (Mobile Phone)"
            placeholder="XXX XXX XXXX"
          />
          <SharedInput
            readonly
            label="Phone Number (Home/Office)"
            placeholder="XXX XXX XXXX"
          />
        </div>
      </div>
      <div class="border-b-[1px] pb-4">
        <SharedTypography
          tag="p"
          variant="body-medium"
          weight="medium"
          label="Address"
          class="py-4"
        />
        <div class="grid lg:grid-cols-2 gap-5">
          <div class="lg:col-span-2">
            <SharedInput
              readonly
              :value="profile?.address.line_1"
              label="Address"
              placeholder="Address"
            />
          </div>
          <SharedInput
            readonly
            :value="profile?.address.province"
            label="Province"
            placeholder="Select Sender"
          />
          <SharedInput
            readonly
            :value="profile?.address.district"
            label="District"
            placeholder="Select Sender"
          />
          <SharedInput
            readonly
            :value="profile?.address.province"
            label="City"
            placeholder="Select Sender"
          />
          <SharedInput
            readonly
            :value="profile?.address.postal_code"
            label="Postal Code"
            placeholder="Select Sender"
          />
        </div>
      </div>
      <div class="flex justify-between pt-4">
        <ElButton class="!h-[44px]" @click="handleCancelClick">
          <SharedTypography tag="p" variant="body-small" label="Cancel" />
        </ElButton>
        <ElButton
          type="primary"
          @click="handlePurchaseClick"
          class="!bg-primary-400 !h-[44px]"
        >
          <div class="flex gap-1 items-center">
            <SharedTypography tag="p" variant="body-small" label="Purchase" />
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

const ProfileAddressForm = defineAsyncComponent(
  () => import("~/components/profile/ProfileAddressForm.vue")
);

const profileStore = useProfileStore();
const { profile } = storeToRefs(profileStore);
const usePlanRedeem = usePlanRedeemComposable();
const alertDialogStore = useAlertDialogStore();
const {
  isAlertDialogOpen,
  header,
  description,
  onConfirm,
  variants,
  confirmBtnLabel,
} = storeToRefs(alertDialogStore);
const dialogStore = useDialogStore();
const dialog = storeToRefs(dialogStore);
const route = useRoute();
const router = useRouter();
const { get, user } = await useUserComposable();

usePlanRedeem.uid.value = route.query["plan-uid"] as string;

const onUpdateSuccess = async () => {
  dialog.isDialogOpen.value = false;
  await get();
  profile.value = user.value;
  router.push(`/cart?plan-uid=${usePlanRedeem.uid.value}`);
};

if (
  !profile.value?.address ||
  Object.entries(profile.value.address).some(
    ([key, value]) => key !== "website" && !value && key !== "line_2"
  )
) {
  router.push("/profile");
  dialog.isDialogOpen.value = true;
  dialog.isEdit.value = true;

  dialog.header.value.title = "Edit Profile";
  dialog.header.value.icon = Profile;
  dialog.header.value.color = "warning";

  dialog.body.value = h(ProfileAddressForm, {
    data: null,
    onSuccess: onUpdateSuccess,
  });
}

const handlePurchaseClick = async () => {
  header.value.icon = ShoppingCart;
  header.value.title = "Purchase";
  description.value = "Are you sure to purchase this plan ?";

  isAlertDialogOpen.value = true;
  confirmBtnLabel.value = "Confirm";
  onConfirm.value = async () =>
    await usePlanRedeem.create(async (invoiceId) => {
      await router.push(`/order/${invoiceId}`);
    });
};

const handleCancelClick = () => {
  router.push("/subscriptions");
};
</script>

<style scoped></style>
