<template>
  <el-table :data="useGetSender.senders.value.items" header-cell-class-name="table-header" 
    :class="`w-100 ${ useGetSender.senders.value.items.length > 0 && '!max-h-[762px] !overflow-auto' }`" @sort-change="handleSortChange">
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
          <IconsEyeOpen class="transition-all hover:scale-125 cursor-pointer"/>
          <IconsPencil class="transition-all hover:scale-125 cursor-pointer"/>
          <IconsCopy class="transition-all hover:scale-125 cursor-pointer"/>
          <IconsTrash class="transition-all hover:scale-125 cursor-pointer"/>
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
        v-model="useGetSender.query.value.limit"   
        :items="pageRows" 
        class="!w-[75px]"
      /> 
    </div>
    <div> 
      <el-pagination v-model:current-page="useGetSender.query.value.page" layout="prev, pager, next" :total="useGetSender.senders.value.total"/> 
    </div>
  </div>
</template>

<script setup lang="ts">
import useGetSendingComposable from '~/composables/sending/use.get.sending.composable';

const pageRows = [
  { value: 10, label: '10' },
  { value: 25, label: '25' },
  { value: 50, label: '50' },
  { value: 100, label: '100' },
];

const handleStatusChange = (value: string | number | boolean, uid: string) => {
  console.log(`Status ${uid} changed to ${value}`);
};

const handleSortChange = ({ column, prop, order }) => {
  console.log(`Sorting by ${prop} in ${order} order`);
}

const useGetSender = useGetSendingComposable()
await useGetSender.getSenders()


// const tableData = [
//   ...useSender.senders.value,
//   {
//     uid: "01956e71-2b22-7e11-b7b3-52a0fc367ff6",
//     sender_id: "JAKE.SMS",
//     status: "PENDING",
//     document: "sender/sender-01956e70-d2ea-75c6-85e4-782fb8bae286.jpg",
//     url_link_text: null,
//     text_snippet: "OKAY",
//     category: "MKT",
//     company_name: "SMS2FLY"
//   },
//   {
//     uid: "01956e6d-79d0-73c3-be7f-4e7c814b9a59",
//     sender_id: "VISTA.SMS",
//     status: "ACTIVE",
//     document: null,
//     url_link_text: null,
//     text_snippet: null,
//     category: "MKT",
//     company_name: "SMS2FLY"
//   },
//   {
//     uid: "01956e64-5391-73b1-b489-ceea6c5fe6a7",
//     sender_id: "P.SMS",
//     status: "BLOCK",
//     document: null,
//     url_link_text: null,
//     text_snippet: null,
//     category: "OTP",
//     company_name: "PCOM"
//   },
//   {
//     uid: "01956aea-67f2-7af3-a68e-7d26f9f60fec",
//     sender_id: "llm",
//     status: "PAYMENT REQUIRED",
//     document: null,
//     url_link_text: null,
//     text_snippet: "hgk",
//     category: "MKT",
//     company_name: "pp"
//   },
//   {
//     uid: "01956adf-4a22-77f1-982d-668f2d0b8e10",
//     sender_id: "qweqwe",
//     status: "EXPIRED",
//     document: null,
//     url_link_text: "qwe.com.kh",
//     text_snippet: "qweqwe",
//     category: "MKT",
//     company_name: "weqe"
//   }
// ];


</script>