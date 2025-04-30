<template>
  <el-table
    :data="useContact.contacts.value.items"
    header-cell-class-name="table-header"
    :class="`w-100 ${
      useContact.contacts.value.items.length > 0 &&
      '!max-h-[762px] !overflow-auto'
    }`"
  >
    <el-table-column prop="name" min-width="150" sortable>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Phone'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600"
          :label="scope.row.phone"
        />
      </template>
    </el-table-column>
    <el-table-column prop="created_at" min-width="150px" sortable>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="'Created At'"
        />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <shared-typography
            tag="p"
            variant="body-small"
            class="text-slate-600 text-nowrap"
            :label="dateTimeAsFormat(scope.row.created_at)"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="is_enabled" min-width="150px" sortable>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="'Status'"
        />
      </template>
      <template #default="scope">
        <div class="flex gap-2 items-center">
          <el-switch
            v-model="scope.row.is_enabled"
            @change="(value) => handleStatusChange(scope.row.uid, value as boolean)"
          />
          <div>
            <shared-typography
              tag="span"
              variant="body-small"
              class="text-slate-600"
              :label="scope.row.is_enabled ? 'Active' : 'Inactive'"
            />
          </div>
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="140px">
      <template #header>
        <div class="flex items-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800 dark:text-secondary-250"
            :label="'Actions'"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center gap-5 py-2">
          <IconsPencil
            class="transition-all hover:scale-125 cursor-pointer"
            @click="handleEditClick(scope.row)"
          />
          <IconsTrash
            class="transition-all hover:scale-125 cursor-pointer"
            @click="handleDeleteClick(scope.row.uid)"
          />
        </div>
      </template>
    </el-table-column>
    <template #empty>
      <div class="flex items-center justify-center pt-8">
        <IconsTableDataNotFound />
      </div>
    </template>
  </el-table>
  <div class="flex flex-row justify-between items-center pt-4">
    <div>
      <SharedSelect
        v-model="useContact.contacts.value.limit"
        :items="PAGE_ROWS"
        class="!w-[75px]"
      />
    </div>
    <div>
      <el-pagination
        v-model:current-page="useContact.contacts.value.page"
        :pager-count="pagerCount"
        layout="prev, pager, next"
        :total="useContact.contacts.value.total"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";
import Group3 from "~/components/icons/Group3.vue";
import Trash from "~/components/icons/Trash.vue";
import usePagerCountComposable from "~/composables/table/use.pager.count.composable";
import { dateTimeAsFormat } from "~/helpers/time";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce";
import { useDebounceFn } from "@vueuse/core";
import { PAGE_ROWS } from "~/utils/constants/page.constant";
import ContactDialogContent from "./ContactDialogContent.vue";
import type { ContactDTO } from "~/types/dto/contact/contact.dto";
import useContactComposable from "~/composables/contact/use.contact.composable";
import Phone from "../icons/Phone.vue";

const DialogStore = useDialogStore();
const { isDialogOpen, isEdit, body, header } = storeToRefs(DialogStore);
const alertDialogStore = useAlertDialogStore();
const {
  variants,
  isAlertDialogOpen,
  header: AlertDialogHeader,
  description,
  onConfirm,
} = storeToRefs(alertDialogStore);
const { pagerCount } = usePagerCountComposable();
const useContact = useContactComposable();

const handleEditClick = async (contact: ContactDTO) => {
  useContact.setFormData(contact);

  body.value = ContactDialogContent;

  header.value.title = "Edit Contact";
  header.value.icon = Phone;
  header.value.color = "warning";

  isDialogOpen.value = true;
  isEdit.value = true;
};

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true;
  variants.value = "delete";

  AlertDialogHeader.value.title = "Delete this contact forever?";
  AlertDialogHeader.value.icon = Trash;

  description.value =
    "Are you sure to delete this contact? This action cannot be undone, so please confirm your decision.";

  onConfirm.value = async () => {
    await useContact.deleteById(uid);
    await useContact.get();
  };
};

const handleStatusChange = useDebounceFn(
  async (uid: string, status: boolean) => {
    await useContact.updateStatus(uid, status);
  },
  DEFAULT_DEBOUNCE_MS
);

await useContact.get();
</script>
