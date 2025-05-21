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
        </div>
      </div>
      <hr class="mt-5" />

      <!-- API Endpoint && API Key -->
      <div
        class="grid grid-cols-12 max-xl:gap-x-6 gap-y-2 md:gap-y-6 mt-2 p-4 rounded-lg"
      >
        <div class="col-span-12 md:col-span-2 2xl:col-span-1 flex">
          <el-icon :size="20"><Link /></el-icon>
          <shared-typography
            tag="span"
            variant="body-medium"
            weight="semibold"
            class="text-slate-600"
            :label="$t('sms_api.api_endpoint')"
          />
        </div>
        <div class="col-span-12 md:col-span-10 2xl:col-span-11 flex">
          <shared-typography
            tag="span"
            variant="body-medium"
            weight="semibold"
            class="overflow-hidden cursor-text text-primary-400"
            :label="useGetToken.items.value.public_api_endpoint"
          />
        </div>
        <hr class="col-span-12 md:hidden" />

        <div class="col-span-12 md:col-span-2 2xl:col-span-1 flex">
          <el-icon :size="20"><Key /></el-icon>
          <shared-typography
            tag="span"
            variant="body-medium"
            weight="semibold"
            class="text-slate-600"
            :label="$t('sms_api.api_key')"
          />
        </div>
        <div class="col-span-7 md:col-span-8">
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
          <div v-else class="flex flex-col">
            <shared-typography
              v-if="showToken"
              tag="span"
              variant="body-medium"
              weight="semibold"
              class="cursor-text"
              :label="useGetToken.items.value.user_api_key ?? ''"
            />
            <shared-typography
              v-else
              tag="span"
              variant="body-medium"
              weight="semibold"
              class="cursor-text"
              :label="
                useGetToken.items.value.user_api_key
                  ? `${useGetToken.items.value.user_api_key.slice(
                      0,
                      4
                    )}...•••${useGetToken.items.value.user_api_key.slice(
                      useGetToken.items.value.user_api_key.length - 4,
                      useGetToken.items.value.user_api_key.length
                    )}`
                  : ''
              "
            />
            <shared-typography
              tag="span"
              variant="body-medium"
              class="text-secondary-700"
              :label="$t('use_this_key_to_authorize_your_requests')"
            />
          </div>
        </div>
        <div
          class="col-span-5 md:col-span-2 flex justify-end items-start gap-x-4"
        >
          <shared-typography
            tag="span"
            variant="body-medium"
            weight="semibold"
            :class="`${
              showToken ? 'text-red-500' : 'text-primary-400'
            } cursor-pointer`"
            :label="showToken ? $t('hidden') : $t('show')"
            @click="showToken = !showToken"
          />

          <shared-copy
            :title="$t('copied_successfully')"
            :value="useGetToken.items.value.user_api_key ?? ''"
            class="-mt-0.5"
          >
            <shared-typography
              tag="span"
              variant="body-medium"
              weight="semibold"
              class="text-primary-400 cursor-pointer"
              :label="$t('copy')"
            />
          </shared-copy>
        </div>
        <div class="col-span-12">
          <el-button
            size="large"
            color="#2d9c5b"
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
            <div class="p-2 flex items-center gap-x-2">
              <component :is="scope.row.icon" />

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
      </el-table>
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import useGetTokenComposable from "~/composables/uncategorized/use.get.develop.config.composable";
import useGenerateTokenComposable from "~/composables/uncategorized/use.generate.public.token.composable";
import type { generateToken } from "~/types/dto/uncategorized";
import useGroubComposable from "~/composables/shared/use-groub";
import { Key, Link, Select } from "@element-plus/icons-vue";

const useGroub = useGroubComposable();
const useGenerateToken = useGenerateTokenComposable();
const useGetToken = useGetTokenComposable();
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

loading.value = true
await useGetToken.getToken();
loading.value = false

const showToken = ref<boolean>(false);
</script>
