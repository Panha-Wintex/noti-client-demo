<template>
  <el-table :data="tableData" header-cell-class-name="table-header" 
    :class="`w-100 ${ tableData.length > 0 && '!max-h-[762px] !overflow-auto' }`">
    <el-table-column width="160">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Date'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.date"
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
          :label="'Package'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.package"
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
    <el-table-column>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Payment Channel'"
        />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <div>
            <component :is="findPaymentChannelIcon(scope.row.paymentChannel)"/>
          </div>
          <shared-typography
            tag="p"
            variant="body-small"
            class="text-slate-600 dark:text-white text-nowrap"
            :label="scope.row.paymentChannel"
        />
        </div>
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
    <el-table-column min-width="60">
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
          <shared-typography
            tag="span"
            variant="body-small"
            class="text-slate-600 dark:text-white"
            :label="scope.row.status"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="80px">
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
  <div v-show="tableData.length > 0" class="flex justify-between items-center pt-4">
    <div>
      <SharedSelect 
        v-model="selectedRow"   
        :items="pageRows" 
        class="!w-[75px]"
      /> 
    </div>
    <div> <el-pagination v-model:current-page="currentPage" layout="prev, pager, next" :total="1000" /> </div>
  </div>
</template>

<script setup lang="ts">
import usePaymentHistoryComposable from '~/composables/home/use.payment.history.composable';
import CreditCardTag from '../icons/order/CreditCardTag.vue';
import PaypalTag from '../icons/order/PaypalTag.vue';
import CashTag from '../icons/order/CashTag.vue';
import KasikornBankTag from '../icons/order/KasikornBankTag.vue';
import TrueMoneyTag from '../icons/order/TrueMoneyTag.vue';

const { selectedRow, currentPage } = usePaymentHistoryComposable();

const pageRows = [
  { value: 10, label: '10' },
  { value: 25, label: '25' },
  { value: 50, label: '50' },
  { value: 100, label: '100' },
];

selectedRow.value = pageRows[0];

const handleStatusChange = (value: string | number | boolean, uid: string) => {
  console.log(`Status ${uid} changed to ${value}`);
};

const paymentChannelIcon = {
  'Credit Card' : ''
}

const paymentChannelIconMap = new Map([
  ["Credit Card", CreditCardTag],
  ["Paypal", PaypalTag],
  ["Cash", CashTag],
  ["Kasikorn Bank", KasikornBankTag],
  ["True Money", TrueMoneyTag]
]);

const findPaymentChannelIcon = (paymentMethod: string) => {
  return paymentChannelIconMap.get(paymentMethod)
}

const tableData = [
  {
    uid: "1",
    date: "09/07/24 11:57:54",
    package: "STARTER",
    credit: 500,
    paymentChannel: "Credit Card",
    amount: 500,
    status: "Active",
  },
  {
    uid: "2",
    date: "09/07/24 11:57:54",
    package: "SME PACKAGE A",
    credit: 2727,
    paymentChannel: "Paypal",
    amount: 1500,
    status: "Active",
  },
  {
    uid: "3",
    date: "09/07/24 11:57:54",
    package: "SME PACKAGE B",
    credit: 6667,
    paymentChannel: "Cash",
    amount: 3000,
    status: "Active",
  },
  {
    uid: "4",
    date: "09/07/24 11:57:54",
    package: "SME PACKAGE C",
    credit: 25000,
    paymentChannel: "Kasikorn Bank",
    amount: 10000,
    status: "Active",
  },
  {
    uid: "5",
    date: "09/07/24 11:57:54",
    package: "SME PACKAGE D",
    credit: 85714,
    paymentChannel: "True Money",
    amount: 30000,
    status: "Active",
  },
  {
    uid: "6",
    date: "09/07/24 11:57:54",
    package: "SME PACKAGE E",
    credit: 151515,
    paymentChannel: "Credit Card",
    amount: 50000,
    status: "Active",
  },
  {
    uid: "7",
    date: "09/07/24 11:57:54",
    package: "SME PACKAGE F",
    credit: 333333,
    paymentChannel: "Paypal",
    amount: 100000,
    status: "Active",
  },
  {
    uid: "8",
    date: "09/07/24 11:57:54",
    package: "Enterprise A",
    credit: 85714,
    paymentChannel: "Cash",
    amount: 30000,
    status: "Active",
  },
  {
    uid: "9",
    date: "09/07/24 11:57:54",
    package: "Enterprise B",
    credit: 151515,
    paymentChannel: "Kasikorn Bank",
    amount: 50000,
    status: "Active",
  },
  {
    uid: "10",
    date: "09/07/24 11:57:54",
    package: "Enterprise C",
    credit: 500000,
    paymentChannel: "True Money",
    amount: 140000,
    status: "Active",
  },
];


</script>