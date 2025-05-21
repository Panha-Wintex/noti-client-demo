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
    <SharedPanel class="space-y-6">
      <BranchTab />

      <div class="bg-[#F5F7FA] grid grid-cols-3 gap-y-4 py-6 rounded-xl">
        <button
          @click="richmenu = 'ADD'"
          :class="[
            richmenu == 'ADD'
              ? 'border-primary-400 text-primary-400'
              : 'text-secondary-650',
            'text-center border-b-2  p-2',
          ]"
        >
          <SharedTypography
            tag="p"
            variant="body-medium"
            :weight="'semibold'"
            :label="$t('add_credit')"
          />
        </button>
        <button
          @click="richmenu = 'REMOVE'"
          :class="[
            richmenu == 'REMOVE'
              ? 'border-primary-400 text-primary-400'
              : 'text-secondary-650',
            'text-center border-b-2  p-2',
          ]"
        >
          <SharedTypography
            tag="p"
            variant="body-medium"
            :weight="'semibold'"
            :label="$t('delete_credit')"
          />
        </button>
        <button
          @click="richmenu = 'REMOVE ALL'"
          :class="[
            richmenu == 'REMOVE ALL'
              ? 'border-primary-400 text-primary-400'
              : 'text-secondary-650',
            'text-center border-b-2  p-2',
          ]"
        >
          <SharedTypography
            tag="p"
            variant="body-medium"
            :weight="'semibold'"
            :label="$t('delete_credit_all')"
          />
        </button>

        <BranchAddCredit
          class="col-span-3 px-6"
          :action="richmenu"
          @update="
            async () => {
              await useCreditLog.getData();
              await getUser(async () => {
                profile = user;
              });
            }
          "
        />
      </div>
      <BranchTableCredit
        :loading="useCreditLog.status.value"
        :data="useCreditLog.credit.value"
        :action="richmenu"
        :status="useCreditLog.status.value"
      />
      <SharedPagination
        v-show="useCreditLog.credit.value.items.length > 0"
        v-model:currentPage="useCreditLog.query.value.page"
        v-model:rows="useCreditLog.query.value.limit"
        :pageSize="useCreditLog.query.value.limit"
        :total="useCreditLog.credit.value.total"
      />
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import { cacheBustedUrl } from "~/helpers/image";
import useCreditLogComposable from "~/composables/subaccount/use.creditlog.composable";
import useUserComposable from "~/composables/user/use.user.composable";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

const profileStore = useProfileStore();
const { profile } = storeToRefs(profileStore);
const { get: getUser, user } = await useUserComposable();
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

useHead({ title: "Credit" });

const useCreditLog = useCreditLogComposable();

const richmenu = ref<"ADD" | "REMOVE" | "REMOVE ALL">("ADD");

loading.value = true
await useCreditLog.getData();
loading.value = false

watch(
  () => richmenu.value,
  async () => {
    useCreditLog.query.value.action =
      richmenu.value == "REMOVE ALL" ? "REMOVE" : richmenu.value;
    useCreditLog.query.value.page = 1;
    useCreditLog.query.value.limit = 10;
    await useCreditLog.getData();
  }
);
watch(
  () => useCreditLog.query,
  useDebounceFn(async () => await useCreditLog.getData(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>
