<template>
  <el-table :data="useSending.senders.value.items" header-cell-class-name="table-header"
    :class="`w-100 ${useSending.senders.value.items.length > 0 && '!max-h-[762px] !overflow-auto'}`">
    <el-table-column prop="senderId" min-width="150" sortable>
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="'Sender ID'" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.sender_id" />
      </template>
    </el-table-column>
    <el-table-column prop="status" min-width="180" sortable>
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap" :label="'Status'" />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <div :class="`
              w-1.5 h-1.5 rounded-full mb-0.5
              ${scope.row.status.toLocaleLowerCase() === 'active' && 'bg-success'}
              ${scope.row.status.toLocaleLowerCase() === 'pending' && 'bg-warning'}
              ${scope.row.status.toLocaleLowerCase() === 'block' && 'bg-error'}
              ${scope.row.status.toLocaleLowerCase().includes('payment') && 'bg-primary'}
              ${scope.row.status.toLocaleLowerCase() === 'expired' && 'bg-secondary-500'}
            `" />
          <shared-typography tag="span" variant="body-small" :class="`
            capitalize
              ${scope.row.status.toLocaleLowerCase() === 'active' && 'text-success'}
              ${scope.row.status.toLocaleLowerCase() === 'pending' && 'text-warning'}
              ${scope.row.status.toLocaleLowerCase() === 'block' && 'text-error'}
              ${scope.row.status.toLocaleLowerCase().includes('payment') && 'text-primary'}
              ${scope.row.status.toLocaleLowerCase() === 'expired' && 'text-secondary-500'}
            `" :label="scope.row.status" />
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="usageType" min-width="150px" sortable>
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium" class="text-secondary-800 text-nowrap"
          :label="'Category'" />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <shared-typography tag="p" variant="body-small" class="text-slate-600 dark:text-white text-nowrap"
            :label="scope.row.category" />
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
      <SharedSelect v-model="useSending.query.value.limit" :items="PAGE_ROWS" class="!w-[75px]" />
    </div>
    <div>
      <el-pagination v-model:current-page="useSending.query.value.page" :pager-count="pagerCount" layout="prev, pager, next"
        :total="useSending.senders.value.total" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PAGE_ROWS } from '~/utils/constants/page.constant';
import useSendingComposable from '~/composables/sending/use.sending.composable';
import Template from '~/components/icons/Template.vue';
import Trash from '~/components/icons/Trash.vue';
import usePagerCountComposable from '~/composables/table/use.pager.count.composable';
import SenderDialogContent from './SenderDialogContent.vue';

const DialogStore = useDialogStore()
const { isDialogOpen, isEdit, body, header } = storeToRefs(DialogStore)
const alertDialogStore = useAlertDialogStore()
const { variants, isAlertDialogOpen, header: AlertDialogHeader, description, onConfirm } = storeToRefs(alertDialogStore)
const useSending = useSendingComposable()
const { pagerCount } = usePagerCountComposable()

const handleEditClick = async (uid: string) => {
  await useSending.getById(uid)
  useSending.setFormData(useSending.sender.value)
  body.value = SenderDialogContent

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

await useSending.get()

</script>