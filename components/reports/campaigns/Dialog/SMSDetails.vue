<template>
  <div @click="handleClick()">
    <slot />
  </div>
  <el-dialog
    v-model="useDialog.isDialogActive.value"
    append-to-body
    style="border-radius: 10px; max-width: 1024px; width: 90%"
  >
    <div class="p-6 space-y-4">
      <div class="max-w-[250px]">
        <SharedInput :prefixIcon="Search" v-model="useSMS.query.value.q" />
      </div>

      <ReportsCampaignsOTPTable
        :data="useSMS.sms.value.items"
        :status="useSMS.status.value"
      />

      <SharedPagination
        v-show="useSMS.sms.value.items.length > 0"
        v-model:currentPage="useSMS.query.value.page"
        v-model:rows="useSMS.query.value.limit"
        :pageSize="useSMS.query.value.limit"
        :total="useSMS.sms.value.total"
      />
    </div>
  </el-dialog>
</template>

<script lang="ts" setup>
import useDialogComposable from "~/composables/shared/use-dialog";
import useSMSComposable from "~/composables/report/use.sms.details.composable";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import Search from "~/components/icons/Search.vue";

defineProps({
  onCreateSuccess: {
    type: Function,
    default: () => {},
  },
});
const route = useRoute();
const slug = route.params.slug as string;

const emit = defineEmits(["cancel", "status"]);
const useSMS = useSMSComposable();
useSMS.uid.value = slug;

const useDialog = useDialogComposable();

const handleClick = async () => {
  if (useSMS.status.value != "loading") {
    emit("status", "loading");
    await useSMS.getData();
    useDialog.toggleDialog();
    emit("status", useSMS.status.value);
  }
};

watch(useDialog.isDialogActive, () => {
  if (!useDialog.isDialogActive.value) {
    useSMS.query.value.q = "";
    useSMS.sms.value.items = [];
    useSMS.query.value.page = 1;
    useSMS.query.value.limit = 10;
  }
});

watch(
  () => useSMS.query,
  useDebounceFn(async () => await useSMS.getData(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>
