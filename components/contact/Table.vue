<template>
  <el-table 
    v-loading="loading === 'loading'"
    :data="data" 
    v-on:sort-change="(value: SortValue) => emit('sortChange', value)"  
    header-cell-class-name="table-header"
    :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`"
    @row-click="handleRowClick"
  >
    <el-table-column prop="phone" min-width="150" sortable>
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="$t('phone')"
        />
      </template>
      <template #default="scope">
        <shared-typography
          tag="span"
          variant="body-small"
          class="text-slate-600"
          :label="scope.row.phone"
        />
      </template>
    </el-table-column>
    <el-table-column prop="created_at" min-width="150px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
          :label="$t('created_at')"
        />
      </template>
      <template #default="scope">
        <div class="flex items-center gap-2">
          <shared-typography
            tag="p"
            variant="body-small"
            class="text-slate-600 text-nowrap"
            :label="dateTimeAsFormat(scope.row.created_at)"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="is_enabled" min-width="150px" column-key="status">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 text-nowrap"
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
              class="text-slate-600"
              :label="scope.row.is_enabled ? $t('active') : $t('inactive')"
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
          <IconsPencil class="transition-all hover:scale-125 cursor-pointer" @click="emit('edit', scope.row)" />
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
import { dateTimeAsFormat } from '~/helpers/time'
import type { ContactDTO } from '~/types/dto/contact/contact.dto'
import type { SortValue } from '~/types/common/table.common'

interface Props {
  data: ContactDTO[]
  loading: 'pending' | 'loading' | 'completed'
}

interface EmitEvents {
  (e: 'edit', data: ContactDTO): void
  (e: 'statusChange',uid: string, value: boolean): void
  (e: 'delete', uid: string): void
  (e: 'sortChange', value:SortValue): void
}

const emit = defineEmits<EmitEvents>()

const props = defineProps<Props>()
const router = useRouter()

const handleRowClick = (row: any, column: any, event: Event) => {
  const columnKey = column.columnKey

  if(['status', 'action'].includes(columnKey)){
    return
  }

  emit('edit', row)
}
</script>
