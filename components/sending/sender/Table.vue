<template>
  <el-table
    v-loading="loading === 'loading'"
    :data="data"
    v-on:sort-change="(value: SortValue) => emit('sortChange', value)"
    header-cell-class-name="table-header"
    :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`"
    @row-click="handleRowClick"
  >
    <el-table-column prop="sender_id" min-width="150" sortable>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="bold"
          class="text-secondary-800 dark:text-secondary-600"
          :label="$t('menu.sender_id')"
        />
      </template>
      <template #default="scope">
        <shared-typography tag="span" variant="body-small" weight="bold" class="text-slate-600 cursor-pointer" :label="scope.row.sender_id" @click="emit('preview', scope.row)"/>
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
          <shared-typography tag="p" variant="body-small" class="text-slate-600 dark:text-white text-nowrap" :label="scope.row.category === 'MKT' ? $t('marketing') : 'OTP'" />
        </div>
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
          <SharedTagsSuccessTag v-if="scope.row.status.toLocaleLowerCase() === 'active'" :text="'data_status.active'" />
          <SharedTagsPendingTag v-else-if="scope.row.status.toLocaleLowerCase() === 'pending'" :text="'data_status.pending'" />
          <SharedTagsDangerTag v-else-if="scope.row.status.toLocaleLowerCase() === 'block'" :text="'data_status.block'" />
          <SharedTagsDangerTag v-else-if="scope.row.status.toLocaleLowerCase() === 'expired'" :text="'data_status.expired'" />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="60px" column-key="action">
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
          <IconsEyeOpen class="transition-all hover:scale-125 cursor-pointer" @click="emit('preview', scope.row)" />
          <IconsTrash class="transition-all hover:scale-125 cursor-pointer" @click="emit('delete', scope.row.uid)" />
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
  loading: "pending" | "loading" | "completed";
}

interface EmitEvents {
  (e: "edit", data: SenderDTO): void;
  (e: "preview", data: SenderDTO): void;
  (e: "delete", uid: string): void;
  (e: "sortChange", value: SortValue): void;
}

const emit = defineEmits<EmitEvents>();

const props = defineProps<Props>();

const handleRowClick = (row: any, column: any, event: Event) => {
  const columnKey = column.columnKey

  if(['action'].includes(columnKey)){
    return
  }

  emit('preview', row)
}
</script>
