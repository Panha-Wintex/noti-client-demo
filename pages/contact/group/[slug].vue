<template>
  <div class="space-y-4">
    <SharedPanel class="overflow-hidden">
      <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
        <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" label="Contact" />
        <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
          <div class="w-full">
            <SharedInput :prefixIcon="Search" v-model="useContact.query.value.q" />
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
import ContactDialogContent from '~/components/contact/ContactDialogContent.vue';
import Phone from '~/components/icons/Phone.vue';
import Search from '~/components/icons/Search.vue';
import useContactComposable from '~/composables/contact/use.contact.composable';

const route = useRoute()
const useContact = useContactComposable()
const DialogStore = useDialogStore()

const groupUid = route.params.slug;
useContact.groupUid.value = groupUid as string

const {
  isDialogOpen,
  header,
  body,
} = storeToRefs(DialogStore)

const handleAddClick = () => {
  header.value.icon = Phone
  header.value.title = 'Add New Contact'
  header.value.color = 'success'
  body.value = ContactDialogContent
  isDialogOpen.value = true
}

</script>