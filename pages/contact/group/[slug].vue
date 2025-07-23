<template>
  <div class="space-y-4">
    <SharedPanel class="overflow-hidden">
      <div
        class="flex flex-col md:flex-row md:justify-between md:items-center pb-4 gap-4"
      >
        <div
          class="flex items-center gap-4 cursor-pointer"
          @click="handleBackClick"
        >
          <IconsLongRightArrow class="rotate-180 text-black" />
          <SharedTypography
            weight="medium"
            tag="h1"
            variant="body-extra-medium"
            :label="$t('menu.contact')"
          />
        </div>
        <div
          class="flex flex-col gap-4 justify-start md:flex-row md:justify-end"
        >
          <div class="w-full">
            <SharedInput
              :prefixIcon="Search"
              v-model="useContact.query.value.q"
            />
          </div>
          <div class="flex">
            <SharedButton
              v-if="usePermissions.permission?.indexOf('export_contacts') >= 0"
              variants="outline"
              :loading="useExportContactGroupID.status.value === 'loading'"
              @click="useExportContactGroupID.exportData()"
            >
              <div class="flex gap-2 items-center">
                <div
                  v-if="useExportContactGroupID.status.value != 'loading'"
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
            <SharedButton variants="outline" @click="handleImportFile">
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
      <ContactTable
        :loading="useContact.status.value"
        :data="useContact.contacts.value.items"
        @edit="handleEditClick"
        @delete="handleDeleteClick"
        @statusChange="handleStatusChange"
        @sortChange="handleSortChange"
      />
      <SharedPagination
        v-model:current-page="useContact.query.value.page"
        :pageSize="useContact.query.value.limit"
        v-model:rows="useContact.query.value.limit"
        :total="useContact.contacts.value.total"
      />
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import Phone from "~/components/icons/Phone.vue";
import Search from "~/components/icons/Search.vue";
import useContactComposable from "~/composables/contact/use.contact.composable";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import type { SortValue } from "~/types/common/table.common";
import type { ContactDTO } from "~/types/dto/contact/contact.dto";
import Trash from "~/components/icons/Trash.vue";
import UploadFile from "~/components/icons/UploadFile.vue";
import UploadFileNoBg from "~/components/icons/UploadFileNoBg.vue";
import useExportContactGroupIDComposable from "~/composables/export/use.export.contact.group.id.composable";

const usePermissions = usePermissionsStore();
const route = useRoute();
const router = useRouter();
const useContact = useContactComposable();
const dialogStore = useDialogStore();
const alertDialogStore = useAlertDialogStore();
const { t } = useI18n();

const useExportContactGroupID = useExportContactGroupIDComposable();
useExportContactGroupID.uid.value = route.params.slug as string;

const { isDialogOpen, header, body, height, componentProps, loading } =
  storeToRefs(dialogStore);

const {
  variants,
  isAlertDialogOpen,
  header: AlertDialogHeader,
  description,
  onConfirm,
} = storeToRefs(alertDialogStore);

const groupUid = route.params.slug;
const ccuid = route.query.ccuid;

useContact.groupUid.value = groupUid as string;
useContact.contact.value.country_code_uid = ccuid as string;

await useContact.get();

const handleSubmitSuccess = async () => {
  isDialogOpen.value = false;
  await useContact.get();
};

const handleEditClick = async (data: ContactDTO) => {
  height.value = "215px";
  loading.value = true;
  isDialogOpen.value = true;

  header.value.title = t("edit_contact");
  header.value.icon = Phone;
  header.value.color = "warning";

  const module = await import("~/components/contact/ContactForm.vue");

  componentProps.value = {
    data,
    groupUid: groupUid as string,
    onSuccess: handleSubmitSuccess,
  };

  body.value = module.default;

  loading.value = false;
};

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true;
  variants.value = "delete";

  AlertDialogHeader.value.title = t("delete_contact_forever");
  AlertDialogHeader.value.icon = Trash;

  description.value = t("delete_contact_confirmation");
  onConfirm.value = async () => {
    await useContact.deleteById(uid);
    await useContact.get();
  };
};

const handleStatusChange = useDebounceFn((uid: string, status: boolean) => {
  useContact.updateStatus(uid, status);
}, DEFAULT_DEBOUNCE_MS);

const handleSortChange = (value: SortValue) => {
  useContact.query.value.order = value.prop;
  useContact.query.value.sort = value.order === "descending" ? "desc" : "asc";
};

const handleAddClick = async () => {
  height.value = "215px";
  loading.value = true;
  isDialogOpen.value = true;

  header.value.icon = Phone;
  header.value.title = t("add_new_contact");
  header.value.color = "success";

  const module = await import("~/components/contact/ContactForm.vue");

  componentProps.value = {
    groupUid: groupUid as string,
    onSuccess: handleSubmitSuccess,
  };

  body.value = module.default;

  loading.value = false;
};

const handleImportFile = async () => {
  height.value = "241px";
  loading.value = true;
  isDialogOpen.value = true;

  header.value.icon = UploadFile;
  header.value.title = t("import_contact");
  header.value.color = "info";

  const module = await import("~/components/contact/ContactUploadForm.vue");

  componentProps.value = {
    groupUid: groupUid as string,
    countryCodeUid: useContact.contact.value.country_code_uid,
    onSuccess: handleSubmitSuccess,
  };

  body.value = module.default;
  loading.value = false;
};

const localePath = useLocalePath();
const handleBackClick = () => {
  router.push(localePath("/contact/group"));
};
</script>
