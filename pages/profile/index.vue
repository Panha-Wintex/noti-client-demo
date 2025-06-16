<template>
  <div class="space-y-8">
    <SharedPanel>
      <div class="flex items-center justify-between">
        <SharedTypography
          tag="h1"
          variant="headline-1"
          weight="medium"
          :label="$t('menu.profile')"
        />
        <SharedButton
          variants="outline"
          class="!border-secondary-300 !w-auto"
          @click="handleEditClick"
        >
          <div class="flex items-center gap-2">
            <div class="pb-1">
              <IconsPencil class="text-secondary-700" />
            </div>
            <SharedTypography
              tag="p"
              variant="body-small"
              class="text-secondary-700"
              :label="$t('edit')"
            />
          </div>
        </SharedButton>
      </div>

      <div class="grid md:grid-cols-2 gap-4">
        <div class="flex gap-3">
          <div class="w-[64px] h-[64px] rounded-full overflow-hidden">
            <img
              :src="cacheBustedUrl(profileMe?.user.avatar as string) || '/images/user.png'"
              alt="user avatar"
              class="w-full h-full object-contain"
            />
          </div>
          <div class="space-y-2">
            <SharedTypography
              tag="p"
              weight="medium"
              variant="body-medium"
              :label="user.fullname"
            />
            <SharedButton
              variants="outline"
              class="!border-secondary-300 !w-auto !h-[36px]"
              @click="handlePasswordChangeClick"
            >
              <div class="flex items-center gap-1">
                <IconsLock class="text-secondary-700" />
                <SharedTypography
                  tag="p"
                  variant="body-small"
                  weight="medium"
                  class="text-secondary-700"
                  :label="$t('change_password')"
                />
              </div>
            </SharedButton>
            <SharedTypography
              tag="p"
              variant="body-small"
              class="text-secondary-700"
              :label="$t('credit_balance')"
            />
            <div class="flex items-center gap-3">
              <IconsCoin />
              <SharedTypography
                tag="p"
                weight="medium"
                variant="body-medium"
                class="text-primary-400"
                :label="String(user.credit)"
              />
            </div>
          </div>
        </div>
        <div class="space-y-2">
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('e_mail') + `: ${user?.email || '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('mobile_no') + `: ${user?.phone || '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('member_type') + `: ${user.type || '--'}`"
          />
        </div>
      </div>

      <hr class="my-6" />

      <div>
        <div class="flex justify-between items-center">
          <SharedTypography
            tag="h1"
            variant="headline-1"
            weight="medium"
            :label="$t('address')"
          />
          <SharedButton
            variants="outline"
            class="!border-secondary-300 !w-auto"
            @click="handleAddressEditClick"
          >
            <div class="flex items-center gap-2">
              <div class="pb-1">
                <IconsPencil class="text-secondary-700" />
              </div>
              <SharedTypography
                tag="p"
                variant="body-small"
                class="text-secondary-700"
                :label="$t('edit')"
              />
            </div>
          </SharedButton>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('company') + `: ${user?.address?.fullname || '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('website') + `: ${user?.address?.website || '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('tax_number') + `: ${user?.address?.tax_id || '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('business') + `: ${user?.address?.business_type || '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700 col-span-2"
            :label="$t('address') + `: ${user?.address?.line_1 || '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('district') + `: ${user?.address?.district || '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('province') + `: ${user?.address?.province || '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('post_code') + `: ${user?.address?.postal_code || '--'}`"
          />
          <SharedTypography
            tag="p"
            variant="body-medium"
            class="text-secondary-700"
            :label="$t('country') + `: ${user?.address?.country || '--'}`"
          />
        </div>
      </div>
    </SharedPanel>

    <SharedPanel>
      <SharedCurrentPlan :currentPlan="currentPlan" />
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import Lock from "~/components/icons/Lock.vue";
import Profile from "~/components/icons/Profile.vue";
import usePlanRedeemComposable from "~/composables/plan-redeem/use.plan-redeem.composable";
import useUserComposable from "~/composables/user/use.user.composable";
import { cacheBustedUrl } from "~/helpers/image";
import { errorNotification } from "~/helpers/notification";

const profileStore = useProfileStore();
const { userInfo } = storeToRefs(profileStore);
const { user, get: getUser } = useUserComposable();
const { getCurrentPlanRedeem, currentPlan } = usePlanRedeemComposable();
const webConfigStore = useWebConfigStore()
const { profileMe } = storeToRefs(webConfigStore)
const dialogStore = useDialogStore();
const { isDialogOpen, header, isEdit, body, width, height, componentProps, loading } = storeToRefs(dialogStore);
const mounted = ref(false);
const { t } = useI18n();

if (userInfo.value) {
  user.value = userInfo.value;
} else {
  errorNotification({
    title: "Error",
    message: t("notification.profile_not_found"),
  });
}

const onUpdateSuccess = async () => {
  await getUser();
  userInfo.value = user.value;
  isDialogOpen.value = false;
};

const handlePasswordChangeClick = async() => {
  loading.value = true
  width.value = "650px";
  height.value = "356px"
  isEdit.value = true;
  isDialogOpen.value = true;

  header.value.title = t("change_password");
  header.value.icon = Lock;
  header.value.color = "warning";

  const module = await import("~/components/profile/ProfilePasswordForm.vue");

  componentProps.value = {
    data: user.value,
    onSuccess: onUpdateSuccess,
  };

  body.value = module.default

  loading.value = false
};

const handleEditClick = async() => {
  loading.value = true
  height.value = '698px'
  isDialogOpen.value = true;
  isEdit.value = true;

  header.value.title = t("profile.edit_profile");
  header.value.icon = Profile;
  header.value.color = "warning";

  const module = await import("~/components/profile/ProfileForm.vue");

  componentProps.value = {
    data: user.value,
    onSuccess: onUpdateSuccess,
  };

  // Assign the component to `body`
  body.value = module.default;
  loading.value = false
};

const handleAddressEditClick = async() => {
  loading.value = true
  height.value = '564px'
  isDialogOpen.value = true;

  header.value.title = t("edit_address");
  header.value.icon = Profile;
  header.value.color = "warning";

  const module = await import("~/components/profile/ProfileAddressForm.vue");

  componentProps.value = {
    data: user.value,
    onSuccess: onUpdateSuccess,
  };

  // Assign the component to `body`
  body.value = module.default;
  loading.value = false
};

await getCurrentPlanRedeem();

onMounted(async () => {
  mounted.value = true;
});
</script>

<style scoped></style>
