<template>
  <SharedPanel class="overflow-hidden">
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
      <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" label="Template"/>
      <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
        <div class="w-full">
          <SharedInput :prefixIcon="Search" v-model="query.q" />
        </div>
        <div>
          <SharedButton @click="handleAddClick">
            <div class="flex gap-2 items-center">
              <div>
                <IconsPlus />
              </div>
              <SharedTypography label="Add new" weight="medium" tag="p" variant="body-small" />
            </div>
          </SharedButton>
        </div>
      </div>
    </div>
    <SendingTemplateTable />
  </SharedPanel>
</template>

<script setup lang="ts">
import Search from '~/components/icons/Search.vue';
import Template from '~/components/icons/Template.vue';
import TemplateDialogContent from '~/components/sending/template/TemplateDialogContent.vue';
import useTemplateComposable from '~/composables/template/use.template.composable';

const { query } = useTemplateComposable()
const DialogStore = useDialogStore()

const { 
  isDialogOpen,
  header,
  body,
} = storeToRefs(DialogStore)

const handleAddClick = () => {
  header.value.icon = Template
  header.value.title = 'Add New Template'
  header.value.color = 'success'
  body.value = TemplateDialogContent
  isDialogOpen.value = true
}
</script>