<template>
  <div>
    <el-table 
      v-loading="loading === 'loading'"
      :data="data" 
      v-on:sort-change="(value: SortValue) => emit('sortChange', value)"  
      header-cell-class-name="table-header"
      :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`">
      <el-table-column prop="phone" min-width="150" sortable>
        <template #header>
          <shared-typography tag="span" variant="body-extra-small" weight="medium" class="text-secondary-800"
            :label="t('phone')" />
        </template>
        <template #default="scope">
          <shared-typography tag="span" variant="body-small" class="text-slate-600" :label="scope.row.phone" />
        </template>
      </el-table-column>
      <el-table-column prop="reason" min-width="180"> 
        <template #header>
          <shared-typography tag="span" variant="body-extra-small" weight="medium" class="text-secondary-800"
            :label="t('reason')" />
        </template>
        <template #default="scope">
          <shared-typography tag="span" variant="body-small" class="text-slate-600" :label="scope.row.reason" />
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
import type { BlackListDTO } from '~/types/dto/blacklist/blacklist.dto';
import type { SortValue } from '~/types/common/table.common';

interface Props {
  data: BlackListDTO[]
  loading: 'pending' | 'loading' | 'completed'
}

interface EmitEvents {
  (e: 'sortChange', value:SortValue): void
}

const emit = defineEmits<EmitEvents>()

const props = defineProps<Props>()

import { useI18n } from 'vue-i18n';

const { t } = useI18n();

</script>