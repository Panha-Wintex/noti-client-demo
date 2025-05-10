<template>
  <div class="space-y-4">
    <SharedPanel>
      <!-- Document && Generate token -->
      <div class="flex items-center lg:flex lg:items-center lg:justify-between">
        <div class="max-xl:hidden xl:flex xl:items-center">
          <shared-typography
            tag="span"
            variant="body-medium"
            weight="bold"
            class="text-slate-600 dark:text-white"
            label="API"
          />
        </div>
        <div class="max-xl:w-full flex max-md:flex-col items-center gap-2">
          <nuxt-link
            :to="useGetToken.items.value.public_api_document"
            target="_blank"
            class="max-xl:w-full flex items-center justify-center gap-x-2 p-[10px] border dark:border-secondary-750 rounded-lg"
            :class="{
              'bg-gray-100 cursor-not-allowed':
                !useGetToken.items.value.public_api_document,
            }"
          >
            <svg
              width="18"
              height="20"
              viewBox="0 0 18 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.66659 9.16602H4.66659M6.33325 12.4993H4.66659M11.3333 5.83268H4.66659M14.6666 8.74935V5.66602C14.6666 4.26588 14.6666 3.56582 14.3941 3.03104C14.1544 2.56063 13.772 2.17818 13.3016 1.9385C12.7668 1.66602 12.0667 1.66602 10.6666 1.66602H5.33325C3.93312 1.66602 3.23306 1.66602 2.69828 1.9385C2.22787 2.17818 1.84542 2.56063 1.60574 3.03104C1.33325 3.56582 1.33325 4.26588 1.33325 5.66602V14.3327C1.33325 15.7328 1.33325 16.4329 1.60574 16.9677C1.84542 17.4381 2.22787 17.8205 2.69828 18.0602C3.23306 18.3327 3.93312 18.3327 5.33325 18.3327H7.58325M16.3333 18.3327L15.0833 17.0827M15.9166 14.9993C15.9166 16.6102 14.6107 17.916 12.9999 17.916C11.3891 17.916 10.0833 16.6102 10.0833 14.9993C10.0833 13.3885 11.3891 12.0827 12.9999 12.0827C14.6107 12.0827 15.9166 13.3885 15.9166 14.9993Z"
                stroke="#344054"
                stroke-width="1.66667"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <shared-typography
              tag="span"
              variant="body-small"
              weight="semibold"
              class="text-secondary-900 dark:text-white"
              :label="$t('document')"
            />
          </nuxt-link>
          <el-button
            type="primary"
            class="max-xl:w-full"
            size="large"
            :loading="useGenerateToken.status.value == 'loading'"
            @click="
              useGenerateToken.generatePublicToken(
                async (res: generateToken) => {
                  useGetToken.items.value.user_api_key = res.token;
                }
              )
            "
          >
            <div class="flex items-center justify-center gap-2">
              <svg
                width="16"
                height="20"
                viewBox="0 0 16 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.1667 4.27182C13.9345 5.55976 15.0834 7.64604 15.0834 10.0007C15.0834 13.9127 11.9121 17.084 8.00008 17.084H7.58342M3.83341 15.7295C2.06564 14.4415 0.916748 12.3553 0.916748 10.0007C0.916748 6.08863 4.08806 2.91732 8.00008 2.91732H8.41675M8.83342 18.6673L7.16675 17.0007L8.83342 15.334M7.16675 4.66732L8.83342 3.00065L7.16675 1.33398"
                  stroke="#FFFFFF"
                  stroke-width="1.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <shared-typography
                tag="span"
                variant="body-small"
                weight="semibold"
                :label="$t('generate_token')"
              />
            </div>
          </el-button>
        </div>
      </div>

      <!-- API Endpoint && API Key -->
      <div
        class="bg-secondary-100 dark:bg-slate-700 grid grid-cols-12 max-xl:gap-x-6 gap-y-8 mt-4 p-4 rounded-lg"
      >
        <div
          class="col-span-12 md:col-span-2 2xl:col-span-1 flex max-md:justify-center max-md:items-center"
        >
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600 dark:text-white"
            :label="$t('sms_api.api_endpoint')"
          />
        </div>
        <div
          class="col-span-12 md:col-span-10 2xl:col-span-11 flex max-md:justify-center items-center"
        >
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-primary-500 overflow-hidden cursor-text"
            :label="useGetToken.items.value.public_api_endpoint"
          />
        </div>
        <div
          class="col-span-12 md:col-span-2 2xl:col-span-1 flex max-md:justify-center max-md:items-center"
        >
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600 dark:text-white"
            :label="$t('sms_api.api_key')"
          />
        </div>
        <div class="col-span-12 md:col-span-9 2xl:col-span-10">
          <div
            v-if="useGenerateToken.status.value == 'loading'"
            class="rounded-md p-4 w-full"
          >
            <div class="animate-pulse flex space-x-4">
              <div class="flex-1 space-y-6 py-1">
                <div class="h-2 bg-secondary-950 rounded" />
                <div class="space-y-3">
                  <div class="grid grid-cols-3 gap-4">
                    <div class="h-2 bg-secondary-950 rounded col-span-2" />
                    <div class="h-2 bg-secondary-950 rounded col-span-1" />
                  </div>
                  <div class="h-2 bg-secondary-950 rounded" />
                </div>
              </div>
            </div>
          </div>
          <div v-else>
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              class="text-primary-500 cursor-text"
              :label="useGetToken.items.value.user_api_key ?? ''"
            />
          </div>
        </div>
        <div
          class="col-span-12 md:col-span-1 2xl:col-span-1 flex justify-end md:justify-center items-center"
        >
          <shared-copy
            :title="$t('copied_successfully')"
            :value="useGetToken.items.value.user_api_key ?? ''"
          >
            <el-button type="default" size="large">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.16675 12.4993C3.39018 12.4993 3.00189 12.4993 2.69561 12.3725C2.28723 12.2033 1.96277 11.8789 1.79362 11.4705C1.66675 11.1642 1.66675 10.7759 1.66675 9.99935V4.33268C1.66675 3.39926 1.66675 2.93255 1.8484 2.57603C2.00819 2.26243 2.26316 2.00746 2.57676 1.84767C2.93328 1.66602 3.39999 1.66602 4.33341 1.66602H10.0001C10.7767 1.66602 11.1649 1.66602 11.4712 1.79288C11.8796 1.96204 12.2041 2.2865 12.3732 2.69488C12.5001 3.00116 12.5001 3.38945 12.5001 4.16602M10.1667 18.3327H15.6667C16.6002 18.3327 17.0669 18.3327 17.4234 18.151C17.737 17.9912 17.992 17.7363 18.1518 17.4227C18.3334 17.0661 18.3334 16.5994 18.3334 15.666V10.166C18.3334 9.23259 18.3334 8.76588 18.1518 8.40937C17.992 8.09576 17.737 7.84079 17.4234 7.68101C17.0669 7.49935 16.6002 7.49935 15.6667 7.49935H10.1667C9.23333 7.49935 8.76662 7.49935 8.4101 7.68101C8.09649 7.84079 7.84153 8.09576 7.68174 8.40937C7.50008 8.76588 7.50008 9.2326 7.50008 10.166V15.666C7.50008 16.5994 7.50008 17.0661 7.68174 17.4227C7.84153 17.7363 8.09649 17.9912 8.4101 18.151C8.76662 18.3327 9.23333 18.3327 10.1667 18.3327Z"
                  stroke="#475467"
                  stroke-width="1.66667"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </el-button>
          </shared-copy>
        </div>
      </div>

      <el-table :data="useGroub.httpCode.value" size="large" class="mt-6">
        <el-table-column min-width="70px">
          <template #header>
            <div class="flex items-center space-x-2">
              <shared-typography
                tag="span"
                variant="body-extra-small"
                weight="medium"
                class="text-secondary-800 dark:text-secondary-frostedsilver"
                :label="$t('code')"
              />
            </div>
          </template>
          <template #default="scope">
            <div class="p-2 flex items-center">
              <shared-typography
                tag="span"
                variant="body-small"
                weight="medium"
                class="text-slate-600 dark:text-white"
                :label="scope.row.uid"
              />
            </div>
          </template>
        </el-table-column>
        <el-table-column class="min-w-[115px] lg:min-w-[300px]">
          <template #header>
            <div class="flex items-center">
              <shared-typography
                tag="span"
                variant="body-extra-small"
                weight="medium"
                class="text-secondary-800 dark:text-secondary-frostedsilver"
                :label="$t('description')"
              />
            </div>
          </template>
          <template #default="scope">
            <div class="flex items-center">
              <shared-typography
                tag="span"
                variant="body-small"
                weight="medium"
                class="text-slate-600 dark:text-white"
                :label="scope.row.descriptionEN"
              />
            </div>
          </template>
        </el-table-column>
        <!-- <el-table-column class="min-w-[115px] lg:min-w-[300px]">
          <template #header>
            <div class="flex items-center">
              <shared-typography
                tag="span"
                variant="body-extra-small"
                weight="medium"
                class="text-secondary-800 dark:text-secondary-frostedsilver"
                :label="$t('คำอธิบาย (ภาษาไทย)')"
              />
            </div>
          </template>
          <template #default="scope">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              class="text-slate-600 dark:text-white"
              :label="scope.row.descriptionLocal"
            />
          </template>
        </el-table-column> -->
      </el-table>
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import useGetTokenComposable from "~/composables/uncategorized/use.get.develop.config.composable";
import useGenerateTokenComposable from "~/composables/uncategorized/use.generate.public.token.composable";
import type { generateToken } from "~/types/dto/uncategorized";
import useGroubComposable from "~/composables/shared/use-groub";

const useGroub = useGroubComposable();
const useGenerateToken = useGenerateTokenComposable();
const useGetToken = useGetTokenComposable();
await useGetToken.getToken();
</script>
