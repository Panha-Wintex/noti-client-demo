<template>
  <el-table :data="data" header-cell-class-name="table-header"
    :class="`${data.length > 0 && '!max-h-[762px] !overflow-auto'}`">
    <el-table-column width="160">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('user')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.customer.fullname" />
      </template>
    </el-table-column>
    <el-table-column :label="$t('sms.name')" width="230">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap" :label="$t('created_at')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="dateTimeAsFormat(scope.row.created_at)" />
      </template>
    </el-table-column>
    <el-table-column>
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('amount')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.amount" />
      </template>
    </el-table-column>
    <el-table-column>
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('before')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.before" />
      </template>
    </el-table-column>
    <el-table-column min-width="120px">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('after')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.after" />
      </template>
    </el-table-column>
    <el-table-column min-width="140px">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('type')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="creditLogTypes[scope.row.type as keyof typeof creditLogTypes]" />
      </template>
    </el-table-column>
    <el-table-column min-width="120px">
      <template #header>
        <shared-typography tag="span" variant="body-extra-small" weight="medium"
          class="text-secondary-800 dark:text-secondary-600" :label="$t('description')" />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" class="text-slate-600 dark:text-white"
          :label="scope.row.description" />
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
import { dateTimeAsFormat } from '~/helpers/time';
import type { CreditLogDTO } from '~/types/dto/payment/payment.dto'


interface Props {
  data: CreditLogDTO[]
}

const props = defineProps<Props>()

const creditLogTypes = {
  TOPUP_AUTO: 'Automatic Top-up',
  TOPUP_ADMIN: 'Admin Top-up',
  CAMPAIGNS_DEL: 'Campaign Deduction',
  CAMPAIGNS_CASHBACK: 'Campaign Cashback',
  CAMPAIGNS_FAIL: 'Campaign Failed',
  OTP_DEL: 'OTP Deduction',
  OTP_FAIL: 'OTP Failed',
  ADMIN_REMOVE: 'Admin Removal',
  CREDIT_TRANSFER_DEPOSIT: 'Credit Transfer (Deposit)',
  CREDIT_TRANSFER_WITHDRAW: 'Credit Transfer (Withdraw)',
};

</script>