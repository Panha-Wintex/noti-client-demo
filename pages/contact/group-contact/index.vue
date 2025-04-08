<template>
  <div class="space-y-4">
    <SharedReportCard :icon="Group" label="Number of all contact" value="10" class="bg-white w-full md:w-[352px]" />
    <SharedPanel class="overflow-hidden">
      <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
        <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" label="Group Contact" />
        <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
          <div class="w-full">
            <SharedInput :prefixIcon="Search" v-model="query.q" />
          </div>
          <div class="flex">
            <SharedButton variants="outline" @click="handleAddClick">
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
      <ContactTable />
    </SharedPanel>
  </div>
</template>

<script setup lang="ts">
import Group from '~/components/icons/Group.vue';
import Search from '~/components/icons/Search.vue';
import Template from '~/components/icons/Template.vue';
import SendingDialogBody from '~/components/sending/sender/SenderDialogBody.vue';
import useSendingComposable from '~/composables/sending/use.sending.composable';

const { query } = useSendingComposable()
const DialogStore = useDialogStore()

const {
  isDialogOpen,
  header,
  body,
} = storeToRefs(DialogStore)

const handleAddClick = () => {
  header.value.icon = Template
  header.value.title = 'Add New Sender'
  header.value.color = 'success'
  body.value = SendingDialogBody
  isDialogOpen.value = true
}

</script>