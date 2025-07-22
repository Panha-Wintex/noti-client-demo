<template>
  <div class="space-y-4">
    <SharedReportCard
      :icon="Group"
      :label="$t('report.number_of_all_contact')"
      :value="useContactGroup.contactGroups.value.total || 0"
      class="bg-white w-full md:w-[352px]"
    />
    <SharedPanel class="overflow-hidden">
      <div
        class="flex flex-col md:flex-row md:justify-between md:items-center pb-4 gap-4"
      >
        <SharedTypography
          weight="medium"
          tag="h1"
          variant="body-extra-medium"
          :label="$t('menu.group_contact')"
        />
        <div
          class="flex flex-col gap-4 justify-start md:flex-row md:justify-end"
        >
          <div class="w-full">
            <SharedInput
              :prefixIcon="Search"
              v-model="useContactGroup.query.value.q"
            />
          </div>
          <div class="flex">
            <SharedButton
              variants="outline"
              :loading="useExportContactGroup.status.value === 'loading'"
              @click="useExportContactGroup.exportData()"
            >
              <div
                class="flex gap-2 items-center"
                v-if="
                  usePermissions.permission?.indexOf('export_contacts') >= 0
                "
              >
                <div
                  v-if="useExportContactGroup.status.value != 'loading'"
                  class="pb-1 rotate-180"
                >
                  <UploadFileNoBg />
                </div>
                <SharedTypography
                  :label="$t('export')"
                  weight="medium"
                  tag="p"
                  variant="body-small"
                />
              </div>
            </SharedButton>
            <SharedButton variants="outline" @click="handleImportClick">
              <div class="flex gap-2 items-center">
                <div>
                  <IconsUploadFileNoBg />
                </div>
                <SharedTypography
                  :label="$t('import')"
                  weight="medium"
                  tag="p"
                  variant="body-small"
                />
              </div>
            </SharedButton>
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
      <ContactGroupTable
        :loading="useContactGroup.status.value"
        :data="useContactGroup.contactGroups.value.items || []"
        @view="handleViewClick"
        @edit="handleEditClick"
        @statusChange="handleStatusChange"
        @delete="handleDeleteClick"
        @sortChange="handleSortChange"
      />
      <SharedPagination
        v-model:rows="useContactGroup.query.value.limit"
        :pageSize="useContactGroup.query.value.limit"
        v-model:currentPage="useContactGroup.query.value.page"
        :total="useContactGroup.contactGroups.value.total"
      />
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import Group3 from "~/components/icons/Group3.vue";
import Group from "~/components/icons/Group4.vue";
import Search from "~/components/icons/Search.vue";
import Trash from "~/components/icons/Trash.vue";
import useContactGroupComposable from "~/composables/contact/use.contact.group.composable";
import type { ContactGroupDTO } from "~/types/dto/contact/contact.group.dto";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import type { SortValue } from "~/types/common/table.common";
import UploadFile from "~/components/icons/UploadFile.vue";
import ShoppingCart from "~/components/icons/ShoppingCart.vue";
import usePlanRedeemComposable from "~/composables/plan-redeem/use.plan-redeem.composable";
import useExportContactGroupComposable from "~/composables/export/use.export.contact.group.composable";
import UploadFileNoBg from "~/components/icons/UploadFileNoBg.vue";

const { t } = useI18n();
const usePermissions = usePermissionsStore();
const useContactGroup = useContactGroupComposable();
const DialogStore = useDialogStore();
const useExportContactGroup = useExportContactGroupComposable();

const { isDialogOpen, header, body, loading, componentProps, height } =
  storeToRefs(DialogStore);

const alertDialogStore = useAlertDialogStore();
const {
  variants,
  isAlertDialogOpen,
  header: AlertDialogHeader,
  description,
  onConfirm,
  confirmBtnLabel,
} = storeToRefs(alertDialogStore);
const router = useRouter();
const localPath = useLocalePath();
const usePlanRedeem = usePlanRedeemComposable();

await usePlanRedeem.getCurrentPlanStatus();
await useContactGroup.get();

const showWarning = () => {
  isAlertDialogOpen.value = true;
  variants.value = "no-cancel";

  AlertDialogHeader.value.title = "Plan Inactive";
  AlertDialogHeader.value.icon = ShoppingCart;

  description.value = "Please subscribe to a plan before proceed to next step";
  confirmBtnLabel.value = "Okay";
  onConfirm.value = async () => {
    router.push(localPath("/subscriptions"));
  };
};

const handleSubmitSuccess = async () => {
  isDialogOpen.value = false;
  await useContactGroup.get();
};

const handleSortChange = (value: SortValue) => {
  useContactGroup.query.value.order = value.prop;
  useContactGroup.query.value.sort =
    value.order === "descending" ? "desc" : "asc";
};
const localePath = useLocalePath();
const handleViewClick = (uid: string, countryCodeUid: string) => {
  router.push(localePath(`/contact/group/${uid}?ccuid=${countryCodeUid}`));
};

const handleEditClick = async (data: ContactGroupDTO) => {
  height.value = "313px";
  loading.value = true;
  isDialogOpen.value = true;

  header.value.title = t("edit_contact_group");
  header.value.icon = Group3;
  header.value.color = "warning";

  const module = await import(
    "~/components/contact/group/ContactGroupForm.vue"
  );

  componentProps.value = {
    onSuccess: handleSubmitSuccess,
  };

  componentProps.value = {
    data: data,
    onSuccess: handleSubmitSuccess,
  };

  body.value = module.default;
  loading.value = false;
};

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true;
  variants.value = "delete";

  AlertDialogHeader.value.title = t(
    "notification.delete_contact_group_forever"
  );
  AlertDialogHeader.value.icon = Trash;

  description.value = t("notification.delete_contact_group_confirmation");

  onConfirm.value = async () => {
    await useContactGroup.deleteById(uid);
    await useContactGroup.get();
  };
};

const handleStatusChange = useDebounceFn((uid: string, status: boolean) => {
  useContactGroup.updateStatus(uid, status, handleSubmitSuccess);
}, DEFAULT_DEBOUNCE_MS);

const handleAddClick = async () => {
  if (!usePlanRedeem.isActive.value) {
    showWarning();
    return;
  }
  height.value = "313px";
  loading.value = true;
  isDialogOpen.value = true;
  header.value.icon = Group3;
  header.value.title = t("add_new_contact_group");
  header.value.color = "success";

  const module = await import(
    "~/components/contact/group/ContactGroupForm.vue"
  );

  componentProps.value = {
    onSuccess: handleSubmitSuccess,
  };

  body.value = module.default;
  loading.value = false;
};

const handleImportClick = async () => {
  if (!usePlanRedeem.isActive.value) {
    showWarning();
    return;
  }
  height.value = "559px";
  loading.value = true;
  isDialogOpen.value = true;

  header.value.icon = UploadFile;
  header.value.title = t("import_contact_group");
  header.value.color = "info";

  const module = await import(
    "~/components/contact/group/ContactGroupUploadForm.vue"
  );

  componentProps.value = {
    onSuccess: handleSubmitSuccess,
  };

  body.value = module.default;
  loading.value = false;
};

watch(
  () => useContactGroup.query,
  useDebounceFn(async () => await useContactGroup.get(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>
