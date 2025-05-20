<template>
  <div class="space-y-4 md:space-y-6">
    <SharedPanel>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="flex gap-x-6 max-md:pb-4 max-md:border-b md:border-r">
          <img
            :src="cacheBustedUrl(profile?.image?.signed_utl as string) || '/images/user.png'"
            alt="user"
            class="max-w-[64px]"
          />
          <div class="flex flex-col justify-between">
            <SharedTypography
              tag="p"
              variant="headline-1"
              :weight="'bold'"
              :label="`${profile?.fullname}`"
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
                :label="`${profile?.phone}`"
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
              :label="`${profile?.credit}`"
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
            v-model="useSubaccount.query.value.q"
          />

          <BranchDialogCreateSubaccountDialog>
            <SharedButton>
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
          </BranchDialogCreateSubaccountDialog>
        </div>
      </div>

      <BranchSubaccountTable
        :loading="useSubaccount.status.value"
        :data="useSubaccount.account.value"
        :query="useSubaccount.query.value"
        @delete="handleDeleteClick"
      />
      <SharedPagination
        v-show="useSubaccount.account.value.items.length > 0"
        v-model:currentPage="useSubaccount.query.value.page"
        v-model:rows="useSubaccount.query.value.limit"
        :pageSize="useSubaccount.query.value.limit"
        :total="useSubaccount.account.value.total"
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

const profileStore = useProfileStore();
const { profile } = storeToRefs(profileStore);

useHead({ title: "Branch" });

const alertDialogStore = useAlertDialogStore();
const {
  variants,
  isAlertDialogOpen,
  header: AlertDialogHeader,
  description,
  onConfirm,
} = storeToRefs(alertDialogStore);

const useDelete = useDeleteComposable();
const useSubaccount = useSubaccountComposable();
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

loading.value = true
await useSubaccount.getData();
loading.value = false

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true;
  variants.value = "delete";

  AlertDialogHeader.value.title = "Delete this template forever?";
  AlertDialogHeader.value.icon = Trash;

  description.value =
    "Are you sure to delete this template? This action cannot be undone, so please confirm your decision.";
  onConfirm.value = async () => {
    useDelete.uid.value = uid;
    await useDelete.deleteSub();
    await useSubaccount.getData();
  };
};

watch(
  () => useSubaccount.query,
  useDebounceFn(async () => await useSubaccount.getData(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>
