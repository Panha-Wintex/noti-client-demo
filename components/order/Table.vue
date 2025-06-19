<template>
  <el-table
    :data="data"
    v-loading="loading === 'loading'"
    v-on:sort-change="(value: SortValue) => emit('sortChange', value)"
    header-cell-class-name="table-header"
    :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`"
    @row-click="handleRowClick"
  >
    <el-table-column width="220">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="$t('date')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600 dark:text-white"
          :label="dateTimeAsFormat(scope.row.created_at)"
        />
      </template>
    </el-table-column>
    <el-table-column :label="$t('sms.name')" width="240">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="semibold"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap"
          :label="$t('order.invoice_key')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          weight="semibold"
          class="text-slate-600 dark:text-white cursor-pointer"
          :label="scope.row.invoice_key"
          @click="emit('view', scope.row.uid)"
        />
      </template>
    </el-table-column>
    <el-table-column min-width="120">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="$t('amount')"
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
    <el-table-column min-width="100px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="$t('order.payment_method')"
        />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <shared-typography
            tag="p"
            variant="body-small"
            class="text-slate-600 dark:text-white text-nowrap"
            :label="scope.row.payment_method?.type ? $t(paymentMethodName[scope.row.payment_method.type as PaymentMethodType]) : ''"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="130px">
      <template #header>
        <div class="w-full text-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800 dark:text-secondary-600"
            :label="$t('status')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex justify-center">
          <SharedTagsSuccessTag
            v-if="scope.row.status.toLocaleLowerCase() === 'approved'"
            :text="'data_status.approved'"
          />
          <SharedTagsDangerTag
            v-else-if="scope.row.status.toLocaleLowerCase() === 'rejected'"
            :text="'data_status.rejected'"
          />
          <SharedTagsDangerTag
            v-else-if="scope.row.status.toLocaleLowerCase() === 'cancelled'"
            :text="'data_status.cancelled'"
          />
          <SharedTagsPendingTag
            v-else-if="scope.row.status.toLocaleLowerCase() === 'pending'"
            :text="'data_status.pending'"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="100px" column-key="action">
      <template #header>
        <div class="flex items-center justify-end">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800 dark:text-secondary-250"
            :label="$t('order.action')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center justify-end gap-4 py-2">
          <IconsEyeOpen
            @click="emit('view', scope.row.uid)"
            class="transition-all hover:scale-125 cursor-pointer"
          />
          <IconsNo
            v-if="scope.row.status.toLocaleLowerCase() === 'pending'"
            @click="emit('cancel', scope.row.uid)"
            class="w-[18px] h-[18px] transition-all hover:scale-125 cursor-pointer text-error"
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
</template>

<script setup lang="ts">
import { dateTimeAsFormat } from "~/helpers/time";
import type { OrderDTO } from "~/types/dto/order/order.dto";
import type { SortValue } from "~/types/common/table.common";
import type { PaymentMethodType } from "~/types/dto/payment/payment.dto";

interface Props {
  data: OrderDTO[];
  loading: "pending" | "loading" | "completed";
}

interface EmitEvents {
  (e: "view", uid: string): void;
  (e: "cancel", uid: string): void;
  (e: "sortChange", value: SortValue): void;
}

const emit = defineEmits<EmitEvents>();

const props = defineProps<Props>();
const router = useRouter()
const paymentMethodName: Record<PaymentMethodType, string> = {
  'BANK_TRANSFERS' : 'payment_methods.bank_transfers',
  'CASHES' : 'payment_methods.cashes',
  'CHEQUES' : 'payment_methods.cheques',
  'CREDIT_CARDS' : 'payment_methods.credit_cards',
  'DEBIT_CARDS' : 'payment_methods.debit_cards',
  'MOBILE_PAYMENTS' : 'payment_methods.mobile_payments',
  'BILL_PAYS' : 'payment_methods.bill_pays',
  'AUTOMATIC_PAYMENTS' : 'payment_methods.automatic_payments',
  'ONLINE_PAYMENT' : 'payment_methods.online_payment',
  'OFFLINE_PAYMENT' : 'payment_methods.offline_payment',
  'ETC': 'payment_method.etc',
};

const handleRowClick = (row: any, column: any, event: Event) => {
  const columnKey = column.columnKey
  const uid = row.uid

  if(['action'].includes(columnKey)){
    return
  }

  router.push(`/order/${uid}`)
}
</script>
