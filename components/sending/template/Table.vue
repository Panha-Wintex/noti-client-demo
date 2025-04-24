<template>
  <div>
    <el-table :data="useTemplate.templates.value.items" header-cell-class-name="table-header"
      :class="`w-100 ${useTemplate.templates.value.items.length > 0 && '!max-h-[762px] !overflow-auto'}`">
      <el-table-column prop="name" min-width="150" sortable>
        <template #header>
          <shared-typography tag="span" variant="body-extra-small" weight="medium"
            class="text-secondary-800" :label="'Template Name'" />
        </template>
        <template #default="scope">
          <shared-typography tag="span" variant="body-small" class="text-slate-600"
            :label="scope.row.name" />
        </template>
      </el-table-column>
      <el-table-column prop="message" min-width="180" sortable>
        <template #header>
          <shared-typography tag="span" variant="body-extra-small" weight="medium"
            class="text-secondary-800" :label="'Message'" />
        </template>
        <template #default="scope">
          <shared-typography tag="span" variant="body-small" class="text-slate-600"
            :label="scope.row.message" />
        </template>
      </el-table-column>
      <el-table-column min-width="120px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800 dark:text-secondary-600"
          :label="'Status'"
        />
      </template>
      <template #default="scope">
        <div class="flex gap-2 items-center">
          <el-switch 
            v-model="scope.row.status" 
            @change="(value: boolean) => handleStatusChange(scope.row.uid, value as boolean)"
          />
          <div>
            <shared-typography  
              tag="span"
              variant="body-small"
              class="text-slate-600 dark:text-white"
              :label="scope.row.status === true ? 'Active' : 'Inactive'"
            />
          </div>
        </div>
      </template>
    </el-table-column>
      <el-table-column min-width="140px">
        <template #header>
          <div class="flex items-center">
            <shared-typography tag="span" variant="body-extra-small" weight="medium"
              class="text-secondary-800 dark:text-secondary-250" :label="'Actions'" />
          </div>
        </template>
        <template #default="scope">
          <div class="flex items-center gap-5 py-2">
            <IconsPencil class="transition-all hover:scale-125 cursor-pointer"
              @click="handleEditClick(scope.row.uid)" />
            <IconsTrash class="transition-all hover:scale-125 cursor-pointer"
              @click="handleDeleteClick(scope.row.uid)" />
          </div>
        </template>
      </el-table-column>
      <template #empty>
        <div class="flex items-center justify-center pt-8">
          <IconsTableDataNotFound />
        </div>
      </template>
    </el-table>
    <div class="flex flex-row justify-between items-center pt-4">
      <div>
        <SharedSelect v-model="useTemplate.query.value.limit" :items="PAGE_ROWS" class="!w-[75px]" />
      </div>
      <div>
        <el-pagination v-model:current-page="useTemplate.query.value.page" :pager-count="pagerCount" layout="prev, pager, next"
          :total="useTemplate.templates.value.total" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PAGE_ROWS } from '~/utils/constants/page.constant';
import Template from '~/components/icons/Template.vue';
import Trash from '~/components/icons/Trash.vue';
import useTemplateComposable from '~/composables/template/use.template.composable';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import usePagerCountComposable from '~/composables/table/use.pager.count.composable';
import TemplateDialogContent from './TemplateDialogContent.vue';

const DialogStore = useDialogStore()
const { isDialogOpen, isEdit, body, header } = storeToRefs(DialogStore)
const alertDialogStore = useAlertDialogStore()
const { variants, isAlertDialogOpen, header: AlertDialogHeader, description, onConfirm } = storeToRefs(alertDialogStore)
const useTemplate = useTemplateComposable()

const { pagerCount } = usePagerCountComposable()

const handleEditClick = async (uid: string) => {
  await useTemplate.getById(uid)
  useTemplate.setFormData(useTemplate.template.value)
  body.value = TemplateDialogContent

  header.value.title = 'Edit Template'
  header.value.icon = Template
  header.value.color = 'warning'

  isDialogOpen.value = true
  isEdit.value = true
}

const handleStatusChange = useDebounceFn(async(uid: string, status: boolean) => {
  await useTemplate.updateStatus(uid, status)
}, DEFAULT_DEBOUNCE_MS)

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true
  variants.value = 'delete'

  AlertDialogHeader.value.title = 'Delete this template forever?'
  AlertDialogHeader.value.icon = Trash

  description.value = 'Are you sure to delete this template? This action cannot be undone, so please confirm your decision.'

  onConfirm.value = async () => {
    await useTemplate.deleteById(uid)
    await useTemplate.get()
  }
}

await useTemplate.get()

</script>