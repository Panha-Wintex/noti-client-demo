<template>
  <SharedPanel class="overflow-hidden">
    <div
      class="flex flex-col md:flex-row md:justify-between md:items-center pb-4"
    >
      <SharedTypography
        label="Sender ID"
        weight="medium"
        tag="h1"
        variant="body-extra-medium"
      />
      <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
        <div class="w-full">
          <SharedInput
            :prefixIcon="Search"
            v-model="useSenderId.query.value.q"
          />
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
    <SendingSenderTable
      :data="useSenderId.senders.value.items"
      @edit="handleEditClick"
      @delete="handleDeleteClick"
      @sortChange="handleSortChange"
    />
    <SharedPagination
      v-model:currentPage="useSenderId.query.value.page"
      v-model:rows="useSenderId.query.value.limit"
      :page-size="useSenderId.query.value.limit"
      :total="useSenderId.senders.value.total"
    />
  </SharedPanel>
</template>

<script setup lang="ts">
import Search from "~/components/icons/Search.vue";
import Template from "~/components/icons/Template.vue";
import useSendingComposable from "~/composables/sending/use.sending.composable";
import type { SortValue } from "~/types/common/table.common";
import type { SenderDTO } from "~/types/dto/sending/sender.dto";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import Trash from "~/components/icons/Trash.vue";

const SenderForm = defineAsyncComponent(
  () => import("~/components/sending/sender/SenderForm.vue")
);

const useSenderId = useSendingComposable();
const DialogStore = useDialogStore();
const alertDialogStore = useAlertDialogStore();
const {
  variants,
  isAlertDialogOpen,
  header: AlertDialogHeader,
  description,
  onConfirm,
} = storeToRefs(alertDialogStore);

await useSenderId.get();

const { isDialogOpen, header, body } = storeToRefs(DialogStore);

const handleSubmitSuccess = async () => {
  await useSenderId.get();
  isDialogOpen.value = false;
};

const handleSortChange = (value: SortValue) => {
  useSenderId.query.value.order = value.prop;
  useSenderId.query.value.sort = value.order === "descending" ? "desc" : "asc";
};

const handleAddClick = () => {
  header.value.icon = Template;
  header.value.title = "Add New Sender";
  header.value.color = "success";

  body.value = h(SenderForm, { onSuccess: handleSubmitSuccess });
  isDialogOpen.value = true;
};

const handleEditClick = async (data: SenderDTO) => {
  header.value.title = "Edit Sender ID";
  header.value.icon = Template;
  header.value.color = "warning";

  body.value = h(SenderForm, { data, onSuccess: handleSubmitSuccess });
  isDialogOpen.value = true;
};

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true;
  variants.value = "delete";

  AlertDialogHeader.value.title = "Delete this template forever?";
  AlertDialogHeader.value.icon = Trash;

  description.value =
    "Are you sure to delete this template? This action cannot be undone, so please confirm your decision.";
  onConfirm.value = async () => {
    await useSenderId.deleteById(uid);
    await useSenderId.get();
  };
};

watch(
  () => useSenderId.query,
  useDebounceFn(async () => await useSenderId.get(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>

<style scoped></style>
