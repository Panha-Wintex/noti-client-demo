<template>
  <SharedPanel class="overflow-hidden">
    <div
      class="flex flex-col md:flex-row md:justify-between md:items-center pb-4"
    >
      <SharedTypography
        :label="$t('menu.sender_id')"
        weight="bold"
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
                :label="$t('add_new')"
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
      :loading="useSenderId.status.value"
      :data="useSenderId.senders.value.items"
      @preview="handlePreviewClick"
      @delete="handleDeleteClick"
      @sortChange="handleSortChange"
    />

    <SharedPagination
      v-show="useSenderId.senders.value.items.length > 0"
      v-model:currentPage="useSenderId.query.value.page"
      v-model:rows="useSenderId.query.value.limit"
      :pageSize="useSenderId.query.value.limit"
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
import usePlanRedeemComposable from "~/composables/plan-redeem/use.plan-redeem.composable";
import ShoppingCart from "~/components/icons/ShoppingCart.vue";

const { t } = useI18n();
const useSenderId = useSendingComposable();
const DialogStore = useDialogStore();
const alertDialogStore = useAlertDialogStore();
const {
  variants,
  isAlertDialogOpen,
  header: AlertDialogHeader,
  description,
  onConfirm,
  confirmBtnLabel,
} = storeToRefs(alertDialogStore);
const { isDialogOpen, header, body, componentProps, loading, height } = storeToRefs(DialogStore);
const usePlanRedeem = usePlanRedeemComposable()
const router = useRouter()
const localPath = useLocalePath()

await usePlanRedeem.getCurrentPlanStatus()
await useSenderId.get();

const handleSubmitSuccess = async () => {
  isDialogOpen.value = false;
  await useSenderId.get();
};

const handleSortChange = (value: SortValue) => {
  useSenderId.query.value.order = value.prop;
  useSenderId.query.value.sort = value.order === "descending" ? "desc" : "asc";
};

const showWarning = () => {
  isAlertDialogOpen.value = true;
  variants.value = "no-cancel";

  AlertDialogHeader.value.title = 'Plan Inactive';
  AlertDialogHeader.value.icon = ShoppingCart

  description.value = 'Please subscribe to a plan before proceed to next step';
  confirmBtnLabel.value = 'Okay'
  onConfirm.value = async() => { router.push(localPath('/subscriptions')) }
} 

const handleAddClick = async() => {
  if(!usePlanRedeem.isActive.value){
    showWarning()
    return
  }
  loading.value = true
  height.value = '796px'
  isDialogOpen.value = true;

  header.value.icon = Template;
  header.value.title = t("add_new_sender");
  header.value.color = "success";

  const module = await import("~/components/sending/sender/SenderForm.vue");

  componentProps.value = {
    onSuccess: handleSubmitSuccess,
  };

  body.value = module.default
  
  loading.value = false
};

const handlePreviewClick = async (data: SenderDTO) => {
  loading.value = true
  height.value = '666px'
  isDialogOpen.value = true;

  header.value.title = t("preview_senderId");
  header.value.icon = Template;
  header.value.color = "info";

  const module = await import("~/components/sending/sender/SenderForm.vue")

  componentProps.value = {
    data,
    onSuccess: handleSubmitSuccess,
    preview: true,
  };

  body.value = module.default

  loading.value = false
};

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true;
  variants.value = "delete";

  AlertDialogHeader.value.title = t("delete_template_forever");
  AlertDialogHeader.value.icon = Trash;

  description.value = t("delete_template_confirmation");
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
