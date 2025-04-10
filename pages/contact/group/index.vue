<template>
  <div class="space-y-4">
    <SharedReportCard :icon="Group" label="Number of all contact" :value="contactGroups.items?.length || 0" class="bg-white w-full md:w-[352px]" />
    <SharedPanel class="overflow-hidden">
      <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
        <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" label="Group Contact" />
        <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
          <div class="w-full">
            <SharedInput :prefixIcon="Search" v-model="query.q" />
          </div>
          <div class="flex">
            <SharedButton variants="outline" @click="handleImportClick">
              <div class="flex gap-2 items-center">
                <div>
                  <IconsUploadFileNoBg />
                </div>
                <SharedTypography label="Import" weight="medium" tag="p" variant="body-small" />
              </div>
            </SharedButton>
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
      <ContactGroupTable />
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import ContactGroupDialogContent from '~/components/contact/group/ContactGroupDialogContent.vue';
import ContactGroupUploadDialogContent from '~/components/contact/group/ContactGroupUploadDialogContent.vue';
import FIleUpload from '~/components/icons/FIleUpload.vue';
import Group3 from '~/components/icons/Group3.vue';
import Group from '~/components/icons/Group4.vue';
import Search from '~/components/icons/Search.vue';
import useContactGroupComposable from '~/composables/contact/use.contact.group.composable';

const { query, contactGroups } = useContactGroupComposable()
const DialogStore = useDialogStore()

const {
  isDialogOpen,
  header,
  body,
} = storeToRefs(DialogStore)

const handleAddClick = () => {
  header.value.icon = Group3
  header.value.title = 'Add New Contact Group'
  header.value.color = 'success'
  body.value = ContactGroupDialogContent
  isDialogOpen.value = true
}

const handleImportClick = () => {
  header.value.icon = FIleUpload
  header.value.title = 'Import Contact Group'
  header.value.color = 'info'
  body.value = ContactGroupUploadDialogContent
  isDialogOpen.value = true
}

</script>