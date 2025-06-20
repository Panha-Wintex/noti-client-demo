<template>
  <div>
    <el-table
      :data="data"
      v-on:sort-change="(value: SortValue) => emit('sortChange', value)"
      header-cell-class-name="table-header"
      :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`"
      @row-click="handleRowClick"
    >
      <el-table-column prop="created_at" min-width="150">
        <template #header>
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('date')"
          />
        </template>
        <template #default="scope">
          <shared-typography
            tag="span"
            variant="body-small"
            class="text-slate-600"
            :label="dateAsFormat(scope.row.created_at)"
          />
        </template>
      </el-table-column>
      <el-table-column prop="name" min-width="180" sortable>
        <template #header>
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="bold"
            class="text-secondary-800"
            :label="$t('sms.name')"
          />
        </template>
        <template #default="scope">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="bold"
            class="text-slate-600"
            :label="scope.row.name"
          />
        </template>
      </el-table-column>
      <el-table-column prop="project_id" min-width="180">
        <template #header>
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('sms.project_id')"
          />
        </template>
        <template #default="scope">
          <shared-typography
            tag="span"
            variant="body-small"
            class="text-slate-600"
            :label="scope.row.project_id"
          />
        </template>
      </el-table-column>
      <el-table-column prop="is_enabled" min-width="120px" column-key="status">
        <template #header>
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800 dark:text-secondary-600"
            :label="$t('status')"
          />
        </template>
        <template #default="scope">
          <div class="flex gap-2 items-center">
            <el-switch
              v-model="scope.row.is_enabled"
              @change="(value) => emit('statusChange',scope.row.uid, value as boolean)"
            />
            <div>
              <shared-typography
                tag="span"
                variant="body-small"
                class="text-slate-600 dark:text-white"
                :label="
                  scope.row.is_enabled === true ? $t('active') : $t('inactive')
                "
              />
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column min-width="140px" column-key="action">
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
            <IconsPencil
              class="transition-all hover:scale-125 cursor-pointer"
              @click="emit('edit', scope.row.uid)"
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
  </div>
</template>

<script setup lang="ts">
import { dateAsFormat } from "~/helpers/time";
import type { SortValue } from "~/types/common/table.common";
import type { OTPProjectDTO } from "~/types/dto/otp.project.dto";

interface Props {
  data: OTPProjectDTO[];
}

interface EmitEvents {
  (e: "edit", uid: string): void;
  (e: "statusChange", uid: string, value: boolean): void;
  (e: "delete", uid: string): void;
  (e: "sortChange", value: SortValue): void;
}

const emit = defineEmits<EmitEvents>();
const router = useRouter()
const props = defineProps<Props>();

const handleRowClick = (row: any, column: any, event: Event) => {
  const columnKey = column.columnKey
  const uid = row.uid
  if(['action', 'status'].includes(columnKey)){
    return
  }

  router.push(`/sms/otp/create?uid=${uid}`)
}
</script>
