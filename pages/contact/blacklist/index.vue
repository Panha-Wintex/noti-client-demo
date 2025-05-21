<template>
  <SharedPanel class="overflow-hidden">
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
      <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" :label="$t('blacklist')" />
      <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
        <div class="w-full">
          <SharedInput :prefixIcon="Search" v-model="query.q" />
        </div>
      </div>
    </div>
    <BlacklistTable 
    :loading="status"
    :data="blacklist.items"
    @sortChange="handleSortChange" />
    <SharedPagination
      v-show="blacklist.items.length > 0"
      v-model:current-page="query.page"
      v-model:rows="query.limit"
      :pageSize="query.limit"
      :total="blacklist.total"
    />
  </SharedPanel>
</template>

<script setup lang="ts">
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import useBlacklistComposable from "~/composables/blacklist/use.blacklist.composable";
import Search from "~/components/icons/Search.vue";

const { get, status, blacklist, query } = useBlacklistComposable();
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

loading.value = true
await get();
loading.value = false

const handleSortChange = (value: { order: string; prop: string }) => {
  query.value.order = value.prop;
  query.value.sort = value.order === "descending" ? "desc" : "asc";
};

watch(
  () => query,
  useDebounceFn(async () => await get(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>
