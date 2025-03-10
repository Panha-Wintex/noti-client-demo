<template>
  <el-table :data="useSending.senders.value.items" header-cell-class-name="table-header" 
    :class="`w-100 ${ useSending.senders.value.items.length > 0 && '!max-h-[762px] !overflow-auto' }`">
    <el-table-column prop="senderId" min-width="150" sortable>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Sender ID'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.sender_id"
        />
      </template>
    </el-table-column>
    <el-table-column prop="status" min-width="180" sortable>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap"
          :label="'Status'"
        />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <div
            :class="`
              w-1.5 h-1.5 rounded-full
              ${scope.row.status.toLocaleLowerCase() === 'active' && 'bg-success'}
              ${scope.row.status.toLocaleLowerCase() === 'pending' && 'bg-pending'}
              ${scope.row.status.toLocaleLowerCase() === 'block' && 'bg-error'}
              ${scope.row.status.toLocaleLowerCase().includes('payment') && 'bg-primary'}
              ${scope.row.status.toLocaleLowerCase() === 'expired' && 'bg-secondary-500'}
            `"
          />
          <shared-typography
            tag="span"
            variant="body-small"
            :class="`
            capitalize
              ${scope.row.status.toLocaleLowerCase() === 'active' && 'text-success'}
              ${scope.row.status.toLocaleLowerCase() === 'pending' && 'text-pending'}
              ${scope.row.status.toLocaleLowerCase() === 'block' && 'text-error'}
              ${scope.row.status.toLocaleLowerCase().includes('payment') && 'text-primary'}
              ${scope.row.status.toLocaleLowerCase() === 'expired' && 'text-secondary-500'}
            `"
            :label="scope.row.status"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="usageType" min-width="150px" sortable>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="'Category'"
        />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <shared-typography
            tag="p"
            variant="body-small"
            class="text-slate-600 dark:text-white text-nowrap"
            :label="scope.row.category"
        />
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
          <IconsPencil class="transition-all hover:scale-125 cursor-pointer" @click="handleEditClick(scope.row.uid)"/>
          <IconsCopy class="transition-all hover:scale-125 cursor-pointer"/>
          <IconsTrash class="transition-all hover:scale-125 cursor-pointer" @click="handleDeleteClick(scope.row.uid)"/>
        </div>
      </template>
    </el-table-column>
    <template #empty>
      <div class="flex items-center justify-center pt-8">
       <IconsTableDataNotFound/>
      </div>
    </template>
  </el-table>
  <div class="flex flex-col justify-center md:flex-row md:justify-between items-center pt-4">
    <div>
      <SharedSelect 
        v-model="useSending.query.value.limit"   
        :items="pageRows" 
        class="!w-[75px]"
      /> 
    </div>
    <div> 
      <el-pagination v-model:current-page="useSending.query.value.page" layout="prev, pager, next" :total="useSending.senders.value.total"/> 
    </div>
  </div>
</template>

<script setup lang="ts">
import Template from '../icons/Template.vue';
import SendingModalBody from './SendingModalBody.vue';
import useSendingComposable from '~/composables/sending/use.sending.composable';

const pageRows = [
  { value: 10, label: '10' },
  { value: 25, label: '25' },
  { value: 50, label: '50' },
  { value: 100, label: '100' },
];

const modalStore = useModalStore()
const { isModalOpen, isEdit, body, header, resetData } = storeToRefs(modalStore)
const useSending = useSendingComposable()
await useSending.getSenders()

const handleEditClick = async(uid: string) => {
  await useSending.getSender(uid)
  useSending.setFormData(useSending.sender.value)
  body.value = SendingModalBody

  header.value.title = 'Edit Sender'
  header.value.icon = Template
  header.value.color = 'pending'

  isModalOpen.value = true
  isEdit.value = true
  modalStore.isEdit = true

  resetData.value = async() => {
    useSending.reset()
  }
}

const handleDeleteClick = async(uid: string) =>  {
  await useSending.deleteSender(uid)
  await useSending.getSenders()
}

</script>