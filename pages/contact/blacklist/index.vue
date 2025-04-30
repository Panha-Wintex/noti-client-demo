<template>
  <SharedPanel class="overflow-hidden">
    <div
      class="flex flex-col md:flex-row md:justify-between md:items-center pb-4"
    >
      <SharedTypography
        weight="medium"
        tag="h1"
        variant="body-extra-medium"
        label="Blacklist"
      />
      <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
        <div class="w-full">
          <SharedInput :prefixIcon="Search" v-model="query.q" />
        </div>
        <div>
          <SharedButton @click="handleAddClick">
            <div class="flex gap-2 items-center">
              <div>
                <IconsPlus />
              </div>
              <SharedTypography
                label="Add new"
                weight="medium"
                tag="p"
                variant="body-small"
              />
            </div>
          </SharedButton>
        </div>
      </div>
    </div>
    <BlacklistTable />
  </SharedPanel>
</template>

<script setup lang="ts">
import Search from "~/components/icons/Search.vue";
import useBlacklistComposable from "~/composables/blacklist/use.blacklist.composable";

const { query } = useBlacklistComposable();

const handleAddClick = () => {};
</script>
