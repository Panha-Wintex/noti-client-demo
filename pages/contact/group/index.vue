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

const { t } = useI18n();

const ContactGroupForm = defineAsyncComponent(
  () => import("~/components/contact/group/ContactGroupForm.vue")
);
const ContactGroupUploadForm = defineAsyncComponent(
  () => import("~/components/contact/group/ContactGroupUploadForm.vue")
);

const useContactGroup = useContactGroupComposable();
const DialogStore = useDialogStore();

const { isDialogOpen, header, body, isEdit } = storeToRefs(DialogStore);

const alertDialogStore = useAlertDialogStore();
const {
  variants,
  isAlertDialogOpen,
  header: AlertDialogHeader,
  description,
  onConfirm,
} = storeToRefs(alertDialogStore);
const router = useRouter();
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

loading.value = true
await useContactGroup.get();
loading.value = false

const handleSubmitSuccess = async () => {
  loading.value = true
  await useContactGroup.get();
  isDialogOpen.value = false;
  loading.value = false
};

const handleSortChange = (value: SortValue) => {
  useContactGroup.query.value.order = value.prop;
  useContactGroup.query.value.sort =
    value.order === "descending" ? "desc" : "asc";
};
const localePath = useLocalePath();
const handleViewClick = (uid: string) => {
  router.push(localePath(`/contact/group/${uid}`));
};

const handleEditClick = async (data: ContactGroupDTO) => {
  body.value = h(ContactGroupForm, {
    data: data,
    onSuccess: handleSubmitSuccess,
  });

  header.value.title = t("edit_contact_group");
  header.value.icon = Group3;
  header.value.color = "warning";

  isDialogOpen.value = true;
  isEdit.value = true;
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
    loading.value = true
    await useContactGroup.deleteById(uid);
    await useContactGroup.get();
    loading.value = false
  };
};

const handleStatusChange = useDebounceFn((uid: string, status: boolean) => {
  useContactGroup.updateStatus(uid, status, handleSubmitSuccess);
}, DEFAULT_DEBOUNCE_MS);

const handleAddClick = () => {
  header.value.icon = Group3;
  header.value.title = t("add_new_contact_group");
  header.value.color = "success";
  body.value = h(ContactGroupForm, { onSuccess: handleSubmitSuccess });
  isDialogOpen.value = true;
};

const handleImportClick = () => {
  header.value.icon = UploadFile;
  header.value.title = t("import_contact_group");
  header.value.color = "info";
  body.value = h(ContactGroupUploadForm, { onSuccess: handleSubmitSuccess });
  isDialogOpen.value = true;
};

watch(
  () => useContactGroup.query,
  useDebounceFn(async () => await useContactGroup.get(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);
</script>
