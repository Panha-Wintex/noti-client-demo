<template>
  <el-table
    v-loading="loading === 'loading'"
    :data="data"
    v-on:sort-change="(value: SortValue) => emit('sortChange', value)"
    header-cell-class-name="table-header"
    :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`"
  >
    <el-table-column prop="sender_id" min-width="150" sortable>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="$t('menu.sender_id')"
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
    <el-table-column prop="status" min-width="180">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600 text-nowrap"
          :label="$t('status')"
        />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <div
            :class="`
              w-1.5 h-1.5 rounded-full mb-0.5
              ${
                scope.row.status.toLocaleLowerCase() === 'active' &&
                'bg-success'
              }
              ${
                scope.row.status.toLocaleLowerCase() === 'pending' &&
                'bg-warning'
              }
              ${scope.row.status.toLocaleLowerCase() === 'block' && 'bg-error'}
              ${
                scope.row.status.toLocaleLowerCase().includes('payment') &&
                'bg-primary'
              }
              ${
                scope.row.status.toLocaleLowerCase() === 'expired' &&
                'bg-secondary-500'
              }
            `"
          />
          <shared-typography
            tag="span"
            variant="body-small"
            :class="`
            capitalize
              ${
                scope.row.status.toLocaleLowerCase() === 'active' &&
                'text-success'
              }
              ${
                scope.row.status.toLocaleLowerCase() === 'pending' &&
                'text-warning'
              }
              ${
                scope.row.status.toLocaleLowerCase() === 'block' && 'text-error'
              }
              ${
                scope.row.status.toLocaleLowerCase().includes('payment') &&
                'text-primary'
              }
              ${
                scope.row.status.toLocaleLowerCase() === 'expired' &&
                'text-secondary-500'
              }
            `"
            :label="scope.row.status"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="usageType" min-width="150px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="$t('sending.category')"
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
            :label="$t('order.action')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center gap-5 py-2">
          <IconsEyeOpen
            class="transition-all hover:scale-125 cursor-pointer"
            @click="emit('edit', scope.row)"
          />
          <IconsTrash
            class="transition-all hover:scale-125 cursor-pointer"
            @click="emit('delete', scope.row.uid)"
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
import type { SortValue } from "~/types/common/table.common";
import type { SenderDTO } from "~/types/dto/sending/sender.dto";

interface Props {
  data: SenderDTO[];
  loading: 'pending' | 'loading' | 'completed'
}

interface EmitEvents {
  (e: "edit", data: SenderDTO): void;
  (e: "delete", uid: string): void;
  (e: "sortChange", value: SortValue): void;
}

const emit = defineEmits<EmitEvents>();

const props = defineProps<Props>();
</script>
