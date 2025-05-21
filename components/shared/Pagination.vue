<template>
  <div class="flex flex-row justify-between items-center pt-4">
    <div>
      <SharedSelect v-model="rows" :items="PAGE_ROWS" class="!w-[75px]" />
    </div>
    <div>
      <el-pagination 
        v-bind="$attrs" 
        v-model:current-page="currentPage" 
        :pager-count="pagerCount" 
        :pageSize="pageSize"
        :total="total"
        
        layout="prev, pager, next"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import usePagerCountComposable from '~/composables/table/use.pager.count.composable';
import { PAGE_ROWS } from '~/utils/constants/page.constant';

const rows = defineModel<number | undefined>('rows', {required: true})
const currentPage = defineModel<number | undefined>('currentPage', {required: true})

const props = defineProps({
  pageSize: {
    type: Number,
    required: true,
    default: 10
  },
  total: {
    type: Number,
    required: true
  }
})

const { pagerCount } = usePagerCountComposable()
</script>
