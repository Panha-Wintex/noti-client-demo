<template>
  <div class="space-y-4 md:space-y-6">
    <SharedPanel>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="flex gap-x-6 max-md:pb-4 max-md:border-b md:border-r">
          <img
            :src="cacheBustedUrl(userInfo?.image?.signed_utl as string) || '/images/user.png'"
            alt="user"
            class="max-w-[64px]"
          />
          <div class="flex flex-col justify-between">
            <SharedTypography
              tag="p"
              variant="headline-1"
              :weight="'bold'"
              :label="`${userInfo?.fullname}`"
            />
            <div class="flex text-secondary-650 gap-x-2">
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="$t('profile.phone_num')"
              />
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="`${userInfo?.phone}`"
              />
            </div>
          </div>
        </div>
        <div class="flex md:flex-col justify-between max-md:items-center">
          <SharedTypography
            tag="p"
            class="text-secondary-650"
            variant="body-medium"
            :label="$t('credit_balance')"
          />
          <div class="flex gap-x-2 items-center">
            <img
              src="/images/coins.svg"
              alt="user"
              class="max-w-[64px] bg-primary-100 p-2 rounded-full"
            />
            <SharedTypography
              tag="p"
              class="text-primary-400"
              variant="body-medium"
              :weight="'semibold'"
              :label="`${userInfo?.credit}`"
            />
          </div>
        </div>
      </div>
    </SharedPanel>
    <SharedPanel>
      <BranchTab />

      <div
        class="flex flex-col md:flex-row md:justify-end md:items-center py-6"
      >
        <div class="flex gap-x-4">
          <SharedInput
            :prefixIcon="Search"
            v-model="useSubAccount.query.value.q"
          />

          <SharedButton @click="handleAddClick">
              <div class="flex gap-2 items-center">
                <IconsPlus />
                <SharedTypography
                  :label="$t('add_new')"
                  weight="medium"
                  tag="p"
                  variant="body-small"
                />
              </div>
          </SharedButton>
        </div>
      </div>

      <BranchSubaccountTable
        :loading="useSubAccount.status.value"
        :data="useSubAccount.account.value.items"
        :query="useSubAccount.query.value"
        @delete="handleDeleteClick"
        @preview="handlePreviewClick"
      />
      <SharedPagination
        v-show="useSubAccount.account.value.items.length > 0"
        v-model:currentPage="useSubAccount.query.value.page"
        v-model:rows="useSubAccount.query.value.limit"
        :pageSize="useSubAccount.query.value.limit"
        :total="useSubAccount.account.value.total"
      />
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import { cacheBustedUrl } from "~/helpers/image";
import Search from "~/components/icons/Search.vue";
import useSubaccountComposable from "~/composables/subaccount/use.subaccount.composable";
import useDeleteComposable from "~/composables/subaccount/use.delete.composable";
import { BranchSubaccountTable } from "#components";
import Trash from "~/components/icons/Trash.vue";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import Group3 from "~/components/icons/Group3.vue";
import type { IGetSubAccount } from "~/types/dto/subaccount";

const profileStore = useProfileStore();
const { userInfo } = storeToRefs(profileStore);
const { t } = useI18n();

const alertDialogStore = useAlertDialogStore();
const {
  variants,
  isAlertDialogOpen,
  header: AlertDialogHeader,
  description,
  onConfirm,
} = storeToRefs(alertDialogStore);

const useDelete = useDeleteComposable();
const useSubAccount = useSubaccountComposable();
const DialogStore = useDialogStore();

const { isDialogOpen, header, body, loading, componentProps, height } = storeToRefs(DialogStore);

await useSubAccount.getData();

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true;
  variants.value = "delete";

  AlertDialogHeader.value.title = t('delete_template_forever');
  AlertDialogHeader.value.icon = Trash;

  description.value = t('delete_template_confirmation');
  onConfirm.value = async () => {
    useDelete.uid.value = uid;
    await useDelete.deleteSub();
    await useSubAccount.getData();
  };
};

const handleSubmitSuccess = async () => {
  isDialogOpen.value = false;
  await useSubAccount.getData();
};

const handlePreviewClick = async(data: IGetSubAccount) => {
  loading.value = true
  height.value = '384px'
  isDialogOpen.value = true

  header.value.title = t('preview_sub_account')
  header.value.icon = Group3
  header.value.color = 'warning'

  const module = await import("~/components/Branch/SubAccountForm.vue");

  componentProps.value = { data };

  body.value = module.default

  loading.value = false
}

const handleAddClick = async() => {
  height.value = '552px'
  loading.value = true
  isDialogOpen.value = true;
  header.value.icon = Group3;
  header.value.title = t('add_subaccount');
  header.value.color = "success";

  const module = await import("~/components/Branch/SubAccountForm.vue");

  componentProps.value = {
    onSuccess: handleSubmitSuccess
  }

  body.value = module.default;
  loading.value = false
};

watch(
  () => useSubAccount.query,
  useDebounceFn(async () => await useSubAccount.getData(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>
