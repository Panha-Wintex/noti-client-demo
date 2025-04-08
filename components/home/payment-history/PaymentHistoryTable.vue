<template>
  <el-table :data="tableData" header-cell-class-name="table-header" 
    :class="`${ tableData.length > 0 && '!max-h-[762px] !overflow-auto' }`">
    <el-table-column width="160">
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
          :label="scope.row.senderId"
        />
      </template>
    </el-table-column>
    <el-table-column label="Name" width="230">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap"
          :label="'Project ID'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.projectId"
        />
      </template>
    </el-table-column>
    <el-table-column>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Amount'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.amount"
        />
      </template>
    </el-table-column>
    <el-table-column>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Credit'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.credit"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="120px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Status'"
        />
      </template>
      <template #default="scope">
        <div class="flex gap-2 items-center">
          <el-switch 
            v-model="scope.row.status" 
            :active-value="'Active'" 
            :inactive-value="'Inactive'"
            @change="(value) => handleStatusChange(value, scope.row.uid)"
          />
          <div>
            <shared-typography
              tag="span"
              variant="body-small"
              class="text-slate-600 dark:text-white"
              :label="scope.row.status"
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
          <IconsEyeOpen class="flex-shrink-0 transition-all hover:scale-125 cursor-pointer"/>
          <IconsPencil class="flex-shrink-0 transition-all hover:scale-125 cursor-pointer"/>
          <IconsCopy class="flex-shrink-0 transition-all hover:scale-125 cursor-pointer"/>
          <IconsTrash class="flex-shrink-0 transition-all hover:scale-125 cursor-pointer"/>
        </div>
      </template>
    </el-table-column>
    <template #empty>
      <div class="flex items-center justify-center pt-8">
       <IconsTableDataNotFound/>
      </div>
    </template>
  </el-table>
  <div v-show="tableData.length > 0" class="flex flex-row justify-between items-center pt-4">
    <div>
      <SharedSelect 
        v-model="selectedRow"   
        :items="pageRows" 
        class="!w-[75px]"
      /> 
    </div>
    <div> <el-pagination v-model:current-page="currentPage" :pager-count="pagerCount" layout="prev, pager, next" :total="1000" /> </div>
  </div>
</template>

<script setup lang="ts">
import usePaymentHistoryComposable from '~/composables/home/use.payment.history.composable';
import usePagerCountComposable from '~/composables/table/use.pager.count.composable';

const { selectedRow, currentPage } = usePaymentHistoryComposable();
const { pagerCount } = usePagerCountComposable()

const pageRows = [
  { value: 10, label: '10' },
  { value: 25, label: '25' },
  { value: 50, label: '50' },
  { value: 100, label: '100' },
];

selectedRow.value = pageRows[0];

const generateSampleData = (numRows: number) => {
  console.log({numRows})
  const data = [];
  for (let i = 0; i < numRows; i++) {
    data.push({
      uid: crypto.randomUUID(),
      senderId: new Date().toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }),
      projectId: "668cc35202f3a7634f532267",
      amount: Math.floor(Math.random() * (95000 - 90000 + 1)) + 90000,
      credit: Math.floor(Math.random() * (95000 - 90000 + 1)) + 90000,
      status: Math.random() > 0.5 ? "Active" : "Inactive"
    });
  }
  return data;
};

const tableData = generateSampleData(25)

const handleStatusChange = (value: string | number | boolean, uid: string) => {
  console.log(`Status ${uid} changed to ${value}`);
};
</script>