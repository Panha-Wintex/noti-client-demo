<template>
  <el-table :data="useOrder.orders.value.items" header-cell-class-name="table-header" 
    :class="`w-100 ${ useOrder.orders.value.items.length > 0 && '!max-h-[762px] !overflow-auto' }`">
    <el-table-column width="220">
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
          :label="format(scope.row.created_at, 'dd/MM/yy HH:mm:ss')"
        />
      </template>
    </el-table-column>
    <el-table-column label="Name" width="240">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap"
          :label="'Invoice Key'"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="scope.row.invoice_key"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="80">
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
          :label="scope.row.actual_price"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="130px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="'Payment Method'"
        />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <div v-if="scope.row?.payment_method?.type">
            <component :is="getPaymentIcon(scope.row?.payment_method?.type)"/>
          </div>
          <shared-typography
            tag="p"
            variant="body-small"
            class="text-slate-600 dark:text-white text-nowrap"
            :label="scope.row.payment_method?.type ?? 'Free'"
        />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="100px">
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
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600"
          :label="scope.row.status"
        />
      </template>
    </el-table-column>
    <el-table-column >
      <template #header>
        <div class="flex items-center justify-end">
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
        <div class="flex items-center justify-end gap-4 py-2">
          <IconsEyeOpen @click="() => handleViewClick(scope.row.uid)" class="transition-all hover:scale-125 cursor-pointer"/>
          <IconsNo v-if="scope.row.status.toLocaleLowerCase() === 'pending'" @click="handleCancelClick(scope.row.uid)" class="w-[18px] h-[18px] transition-all hover:scale-125 cursor-pointer text-error"/>
        </div>
      </template>
    </el-table-column>
    <template #empty>
      <div class="flex items-center justify-center pt-8">
       <IconsTableDataNotFound/>
      </div>
    </template>
  </el-table>
  <div v-show="useOrder.orders.value.items.length > 0" class="flex flex-row justify-between items-center pt-4">
    <div>
      <SharedSelect 
        v-model="useOrder.query.value.limit"   
        :items="PAGE_ROWS" 
        class="!w-[75px]"
      /> 
    </div>
    <div> 
      <el-pagination 
        v-model:current-page="useOrder.query.value.page" 
        :pager-count="pagerCount" 
        layout="prev, pager, next" 
        :total="useOrder.orders.value.total" /> 
    </div>
  </div>
</template>

<script setup lang="ts">
import { format } from 'date-fns';
import useOrderComposable from '~/composables/order/use.order.composable';
import usePagerCountComposable from '~/composables/table/use.pager.count.composable';
import { getPaymentIcon } from '~/helpers/payment';
import { PAGE_ROWS } from '~/utils/constants/page.constant';
import Document from '../icons/Document.vue';
import OrderDetailDialogContent from './OrderDetailDialogContent.vue';
import No from '../icons/No.vue';

const { pagerCount } = usePagerCountComposable()
const useOrder = useOrderComposable()
const useDialog = useDialogStore()
const useAlertDialog = useAlertDialogStore()
const {variants, header: alertDialogHeader, onConfirm, isAlertDialogOpen, confirmBtnLabel} = storeToRefs(useAlertDialog)
const {isDialogOpen, header, body, width} = storeToRefs(useDialog)

await useOrder.get()

const handleViewClick = (uid: string) => {
  nextTick(() => {
    setTimeout(() => {
      width.value = '800px'
      header.value.title = 'Order'
      header.value.icon = Document
      header.value.color = 'info'

      body.value = OrderDetailDialogContent
      useOrder.uid.value = uid
      isDialogOpen.value = true
    }, 300)
  })
}

const handleCancelClick = (uid: string) => {
  variants.value = 'delete'
  alertDialogHeader.value.title = 'Are you sure you want to cancel this order?'
  alertDialogHeader.value.icon = No
  onConfirm.value = async() => await useOrder.cancel(uid, async() => await useOrder.get())
  confirmBtnLabel.value = 'Cancel'
  isAlertDialogOpen.value = true
}

</script>