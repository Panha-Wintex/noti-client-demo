<template>
  <SharedPanel class="overflow-hidden">
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
      <SharedTypography weight="bold" tag="h1" variant="body-extra-medium" :label="$t('sending.template')"/>
      <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
        <div class="w-full">
          <SharedInput :prefixIcon="Search" v-model="useTemplate.query.value.q" />
        </div>
        <div>
          <SharedButton @click="handleAddClick">
            <div class="flex gap-2 items-center">
              <div>
                <IconsPlus />
              </div>
              <SharedTypography :label="$t('add_new')" weight="medium" tag="p" variant="body-small" />
            </div>
          </SharedButton>
        </div>
      </div>
    </div>
    <SendingTemplateTable
      :loading="useTemplate.status.value"
      :data="useTemplate.templates.value.items"
      @statusChange="handleStatusChange"
      @edit="handleEditClick"
      @delete="handleDeleteClick"
      @sortChange="handleSortChange"
    />
    <SharedPagination
      v-show="useTemplate.templates.value.items.length > 0"
      v-model:currentPage="useTemplate.query.value.page"
      v-model:rows="useTemplate.query.value.limit"
      :pageSize="useTemplate.query.value.limit"
      :total="useTemplate.templates.value.total"
    />
  </SharedPanel>
</template>

<script setup lang="ts">
import Search from '~/components/icons/Search.vue';
import Template from '~/components/icons/Template.vue';
import useTemplateComposable from '~/composables/template/use.template.composable';
import type { TemplateDTO } from '~/types/dto/template/template.dto';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import type { SortValue } from '~/types/common/table.common';
import Trash from '~/components/icons/Trash.vue';

const TemplateForm = defineAsyncComponent(() => import('~/components/sending/template/TemplateForm.vue'))

const { t } = useI18n()
const useTemplate = useTemplateComposable()
const DialogStore = useDialogStore()
const alertDialogStore = useAlertDialogStore()
const { variants, isAlertDialogOpen, header: AlertDialogHeader, description, onConfirm } = storeToRefs(alertDialogStore)

const { 
  isDialogOpen,
  header,
  body,
  loading,
  height,
  componentProps
} = storeToRefs(DialogStore)

await useTemplate.get()

const handleSubmitSuccess = async () => {
  isDialogOpen.value = false
  await useTemplate.get()
}
  
  

const handleSortChange = (value: SortValue) => {
  useTemplate.query.value.order = value.prop
  useTemplate.query.value.sort = value.order === 'descending' ? 'desc' : 'asc'
}

const handleAddClick = async() => {
  loading.value = true
  height.value = '361px'
  isDialogOpen.value = true

  header.value.icon = Template
  header.value.title = t('add_new_template')
  header.value.color = 'success'

  const module = await import("~/components/sending/template/TemplateForm.vue");

  componentProps.value = {
    onSuccess: handleSubmitSuccess,
  };

  body.value = module.default
  
  loading.value = false
}

const handleEditClick = async (data: TemplateDTO) => {
  loading.value = true
  height.value = '361px'
  isDialogOpen.value = true

  header.value.title = t('edit_template')
  header.value.icon = Template
  header.value.color = 'warning'

  const module = await import("~/components/sending/template/TemplateForm.vue");

  componentProps.value = {
    data,
    onSuccess: handleSubmitSuccess,
  };

  body.value = module.default

  loading.value = false
}

const handleStatusChange = useDebounceFn((uid: string, status: boolean) => {
  useTemplate.updateStatus(uid, status)
}, DEFAULT_DEBOUNCE_MS)

const handleDeleteClick = async (uid: string) => {
  isAlertDialogOpen.value = true
  variants.value = 'delete'

  AlertDialogHeader.value.title = t('delete_template_forever')
  AlertDialogHeader.value.icon = Trash

  description.value = t('delete_template_confirmation')
  onConfirm.value = async () => {
    await useTemplate.deleteById(uid)
    await useTemplate.get()
  }
}

watch(
  () => useTemplate.query,
  useDebounceFn(async () => await useTemplate.get(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);

</script>