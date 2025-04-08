<template>
  <el-table :data="contactGroups.items" header-cell-class-name="table-header"
    :class="`w-100 ${contactGroups.items.length > 0 && '!max-h-[762px] !overflow-auto'}`">
    <el-table-column prop="senderId" min-width="150" sortable>
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="'Name'" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.name" />
      </template>
    </el-table-column>
    <el-table-column prop="status" min-width="180" sortable>
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap" :label="'Contact'" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.contact_amount" />
      </template>
    </el-table-column>
    <el-table-column prop="usageType" min-width="150px" sortable>
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium" class="text-secondary-800 text-nowrap"
          :label="'Created At'" />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <shared-typography tag="p" variant="body-small" class="text-slate-600 dark:text-white text-nowrap"
            :label="dateTimeAsFormat(scope.row.created_at)" />
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="usageType" min-width="150px" sortable>
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium" class="text-secondary-800 text-nowrap"
          :label="'Status'" />
      </template>
      <template #default="scope">
        <div class="flex gap-2 items-center">
          <el-switch 
            v-model="scope.row.status" 
          />
          <div>
            <shared-typography
              tag="span"
              variant="body-small"
              class="text-slate-600 dark:text-white"
              :label="scope.row.is_enabled === true ? 'Active' : 'Inactive'"
            />
          </div>
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="140px">
      <template #header>
        <div class="flex items-center">
          <shared-typography tag="span" variant="body-extra-small" weight="medium"
            class="text-secondary-800 dark:text-secondary-250" :label="'Actions'" />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center gap-5 py-2">
          <IconsPencil class="transition-all hover:scale-125 cursor-pointer" @click="handleEditClick(scope.row.uid)" />
          <IconsTrash class="transition-all hover:scale-125 cursor-pointer" @click="handleDeleteClick(scope.row.uid)" />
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
      <SharedSelect v-model="contactGroups.limit" :items="PAGE_ROWS" class="!w-[75px]" />
    </div>
    <div>
      <el-pagination v-model:current-page="contactGroups.page" :pager-count="pagerCount" layout="prev, pager, next"
        :total="contactGroups.total" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PAGE_ROWS } from '~/utils/constants/page.constant';
import useSendingComposable from '~/composables/sending/use.sending.composable';
import Template from '~/components/icons/Template.vue';
import Trash from '~/components/icons/Trash.vue';
import usePagerCountComposable from '~/composables/table/use.pager.count.composable';
import useContactGroupComposable from '~/composables/contact/use.contact.group.composable';
import { dateTimeAsFormat } from '~/helpers/time';

const DialogStore = useDialogStore()
const { isDialogOpen, isEdit, body, header } = storeToRefs(DialogStore)
const alertDialogStore = useAlertDialogStore()
const { variants, isAlertDialogOpen, header: AlertDialogHeader, description, onConfirm } = storeToRefs(alertDialogStore)
const useSending = useSendingComposable()
const { pagerCount } = usePagerCountComposable()

const {get, contactGroups} = useContactGroupComposable()

const handleEditClick = async (uid: string) => {
  await useSending.getById(uid)
  useSending.setFormData(useSending.sender.value)
  //body.value = SenderDialogBody

  header.value.title = 'Edit Sender'
  header.value.icon = Template
  header.value.color = 'warning'

  isDialogOpen.value = true
  isEdit.value = true
}

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true
  variants.value = 'delete'

  AlertDialogHeader.value.title = 'Delete this sender forever?'
  AlertDialogHeader.value.icon = Trash

  description.value = 'Are you sure to delete this sender? This action cannot be undone, so please confirm your decision.'

  onConfirm.value = async () => {
    await useSending.deleteById(uid)
    await useSending.get()
  }
}

await get()

</script>