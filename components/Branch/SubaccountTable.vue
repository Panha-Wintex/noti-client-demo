<template>
  <el-table
    :data="data.items"
    header-cell-class-name="table-header"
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
            :src="scope.row.sub_account.image"
            :firstname="scope.row.sub_account.fullname.split(' ')[0]"
            :lastname="scope.row.sub_account.fullname.split(' ')[1]"
          />
          <div class="flex flex-col">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              class="text-slate-600"
              :label="
                scope.row.sub_account.fullname.split(' ')[0] +
                ' ' +
                scope.row.sub_account.fullname.split(' ')[1]
              "
            />
            <shared-typography
              tag="span"
              variant="body-small"
              class="text-secondary-800"
              :label="scope.row.sub_account.email"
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
    <el-table-column min-width="120px">
      <template #header>
        <div class="flex items-center justify-center w-full">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('credit_balance')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex justify-center">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600"
            :label="`${scope.row.sub_account.credit}`"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="140px">
      <template #header>
        <div class="flex items-center justify-center w-full">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('group')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex justify-center">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600"
            :label="scope.row.group_name"
          />
        </div>
      </template>
    </el-table-column>

    <el-table-column min-width="180px">
      <template #header>
        <div class="flex items-center justify-center w-full">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('status')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex justify-center">
          <el-switch
            @change="(value: any) => {
              useUpdateStatus.form.value.status = value;
              useUpdateStatus.uid.value = scope.row.uid;
              useUpdateStatus.update();
            }"
            v-model="scope.row.status"
          />
        </div>
      </template>
    </el-table-column>

    <el-table-column min-width="80px">
      <template #header>
        <div class="flex items-center justify-center w-full">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('order.action')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex justify-center py-2">
          <IconsTrash
            class="transition-all hover:scale-125 cursor-pointer"
            @click="emit('delete', scope.row.uid)"
          />
        </div>
      </template>
    </el-table-column>
  </el-table>
  <div
    v-show="data.items.length > 0"
    class="flex flex-row justify-between items-center pt-4"
  >
    <div>
      <SharedSelect
        v-model="query.limit"
        :items="PAGE_ROWS"
        class="!w-[75px]"
      />
    </div>
    <div>
      <el-pagination
        v-model:current-page="query.page"
        :pager-count="pagerCount"
        layout="prev, pager, next"
        :total="data.total"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { timeAgoHelper } from "~/helpers/time";
import usePagerCountComposable from "~/composables/table/use.pager.count.composable";
import useUpdateStatusComposable from "~/composables/subaccount/use.update.status.composable";
import type { IGetSubacount } from "~/types/dto/subaccount";
import type {
  PaginatedResult,
  PaginatedQuery,
} from "~/types/dto/pagination.dto";
import { PAGE_ROWS } from "~/utils/constants/page.constant";

const { pagerCount } = usePagerCountComposable();

defineProps({
  data: {
    type: Object as PropType<PaginatedResult<IGetSubacount>>,
    required: true,
  },
  query: {
    type: Object as PropType<PaginatedQuery>,
    required: true,
  },
});

const emit = defineEmits(["delete"]);

const useUpdateStatus = useUpdateStatusComposable();
</script>
