<template>
  <SharedPanel class="overflow-hidden">
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
    <SharedTypography label="Sender ID" weight="medium" tag="h1" variant="body-extra-medium" />
    <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
      <div class="w-full">
        <SharedInput :prefixIcon="Search" v-model="query.q" />
      </div>
      <div>
        <SharedButton @click="handleAddClick">
        <div class="flex gap-2 items-center">
          <div>
            <IconsPlus/>
          </div>
          <SharedTypography label="Add new" weight="medium" tag="p" variant="body-small" />
        </div>
      </SharedButton>
      </div>
      
    </div>
  </div>
  <SendingSenderTable/>
  </SharedPanel>
</template>

<script setup lang="ts">
import Search from '~/components/icons/Search.vue';
import Template from '~/components/icons/Template.vue';
import SenderDialogContent from '~/components/sending/sender/SenderDialogContent.vue';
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
  body.value = SenderDialogContent
  isDialogOpen.value = true
}

</script>

<style scoped>

</style>