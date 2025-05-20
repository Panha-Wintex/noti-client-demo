<template>
  <div class="space-y-4">
    <SharedPanel class="overflow-hidden">
      <div
        class="flex flex-col md:flex-row md:justify-between md:items-center pb-4 gap-4"
      >
        <div class="flex items-center gap-4 cursor-pointer" @click="handleBackClick">
          <IconsLongRightArrow
            class="rotate-180 text-black "
          />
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
import Phone from '~/components/icons/Phone.vue';
import Search from '~/components/icons/Search.vue';
import useContactComposable from '~/composables/contact/use.contact.composable';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import type { SortValue } from '~/types/common/table.common';
import type { ContactDTO } from '~/types/dto/contact/contact.dto';
import Trash from '~/components/icons/Trash.vue';
import UploadFile from '~/components/icons/UploadFile.vue';

const ContactForm = defineAsyncComponent(
  () => import("~/components/contact/ContactForm.vue")
);
const ContactUploadForm = defineAsyncComponent(
  () => import("~/components/contact/ContactUploadForm.vue")
);

const route = useRoute();
const router = useRouter();
const useContact = useContactComposable();
const dialogStore = useDialogStore();
const alertDialogStore = useAlertDialogStore();

const { isDialogOpen, header, body } = storeToRefs(dialogStore);

const {
  variants,
  isAlertDialogOpen,
  header: AlertDialogHeader,
  description,
  onConfirm,
} = storeToRefs(alertDialogStore);
const groupUid = route.params.slug;
useContact.groupUid.value = groupUid as string;
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)

loading.value = true
await useContact.get();
loading.value = false

const handleSubmitSuccess = async () => {
  loading.value = true
  await useContact.get();
  isDialogOpen.value = false;
  loading.value = false
};

const handleEditClick = async (data: ContactDTO) => {
  body.value = h(ContactForm, {
    data,
    groupUid: groupUid as string,
    onSuccess: handleSubmitSuccess,
  });

  header.value.title = "Edit Contact";
  header.value.icon = Phone;
  header.value.color = "warning";

  isDialogOpen.value = true;
};

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true;
  variants.value = "delete";

  AlertDialogHeader.value.title = "Delete this contact forever?";
  AlertDialogHeader.value.icon = Trash;

  description.value =
    "Are you sure to delete this contact? This action cannot be undone, so please confirm your decision.";

  onConfirm.value = async () => {
    loading.value = true
    await useContact.deleteById(uid);
    await useContact.get();
    loading.value = false
  };
};

const handleStatusChange = useDebounceFn((uid: string, status: boolean) => {
  useContact.updateStatus(uid, status);
}, DEFAULT_DEBOUNCE_MS);

const handleSortChange = (value: SortValue) => {
  useContact.query.value.order = value.prop;
  useContact.query.value.sort = value.order === "descending" ? "desc" : "asc";
};

const handleAddClick = () => {
  header.value.icon = Phone;
  header.value.title = "Add New Contact";
  header.value.color = "success";
  body.value = h(ContactForm, {
    groupUid: groupUid as string,
    onSuccess: handleSubmitSuccess,
  });
  isDialogOpen.value = true;
};

const handleImportFile = () => {
  header.value.icon = UploadFile;
  header.value.title = "Import Contact";
  header.value.color = "info";
  body.value = h(ContactUploadForm, {
    groupUid: groupUid as string,
    onSuccess: handleSubmitSuccess,
  });
  isDialogOpen.value = true;
};
const localePath = useLocalePath();
const handleBackClick = () => {
  router.push(localePath("/contact/group"));
};
</script>
