<template>
  <el-table
    :data="data.items"
    header-cell-class-name="table-header"
    v-loading="status === 'loading'"
    :class="`w-100 ${data.items.length > 0 && '!max-h-[762px] !overflow-auto'}`"
  >
    <el-table-column min-width="300px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800"
          :label="$t('user')"
        />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-4">
          <shared-avatar
            :src="scope.row.customer.image"
            :firstname="scope.row.customer.fullname.split(' ')[0]"
            :lastname="scope.row.customer.fullname.split(' ')[1]"
          />
          <div class="flex flex-col">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              class="text-slate-600"
              :label="
                scope.row.customer.fullname.split(' ')[0] +
                ' ' +
                scope.row.customer.fullname.split(' ')[1]
              "
            />
            <shared-typography
              tag="span"
              variant="body-small"
              class="text-secondary-800"
              :label="scope.row.customer.email"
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
            class="text-secondary-800"
            :label="$t('created_at')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center">
          <div class="flex items-center">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              class="text-slate-600"
              :label="timeAgoHelper(scope.row.created_at)"
            />
          </div>
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="90px">
      <template #header>
        <div class="flex items-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('amount')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center">
          <div class="flex items-center">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              :class="`${action == 'ADD' ? 'text-green-400' : 'text-red-600'}`"
              :label="`${action == 'ADD' ? '+' : '-'}${scope.row.amount}`"
            />
          </div>
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="90px">
      <template #header>
        <div class="flex items-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('before')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center">
          <div class="flex items-center">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              class="text-slate-600"
              :label="`${scope.row.before}`"
            />
          </div>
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
            class="text-secondary-800"
            :label="$t('after')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600"
            :label="`${scope.row.after}`"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="300px">
      <template #header>
        <div class="w-full text-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('type')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full text-center">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600"
            :label="scope.row.type"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="300px">
      <template #header>
        <div class="w-full text-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('description')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full text-center">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600"
            :label="scope.row.description"
          />
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<script lang="ts" setup>
import { timeAgoHelper } from "~/helpers/time";
import type { IGetCreditLog } from "~/types/dto/subaccount";
import type { PaginatedResult } from "~/types/dto/pagination.dto";

defineProps({
  data: {
    type: Object as PropType<PaginatedResult<IGetCreditLog>>,
    required: true,
  },
  action: {
    type: String as PropType<"ADD" | "REMOVE" | "REMOVE ALL">,
    required: true,
  },
  status: {
    type: String as PropType<"pending" | "loading" | "completed">,
    required: true,
  },
});
</script>
