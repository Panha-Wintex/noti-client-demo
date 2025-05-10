<template>
  <SharedPanel class="space-y-4">
    <div>
      <SharedCalender v-model:selected-range="selectedRange" v-model:selected-date="selectedDate" />
    </div>
    <div>
      <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
        <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" :label="$t('menu.campaigns')" />
        <div class="flex flex-col gap-4 justify-start md:flex-row md:justify-end">
          <div class="w-full">
            <SharedInput :prefixIcon="Search" v-model="query.q" />
          </div>
          <div>
            <SharedButton variants="outline" @click="handleExportClick">
              <div class="flex gap-2 items-center">
                <div class="pb-1">
                  <UploadFileNoBg />
                </div>
                <SharedTypography :label="$t('export')" weight="medium" tag="p" variant="body-small" />
              </div>
            </SharedButton>
          </div>
        </div>
      </div>

      <ReportsCampaignsTable />
    </div>
  </SharedPanel>
</template>

<script setup lang="ts">
import Search from '~/components/icons/Search.vue'
import UploadFileNoBg from '~/components/icons/UploadFileNoBg.vue'
import type { SelectedRange } from '~/components/shared/Calender.vue'
import useCampaignComposable from '~/composables/campaign/use.campaign.composable'

const { query } = useCampaignComposable()
const selectedDate = ref<Date>()
const selectedRange = ref<SelectedRange>({
  from: null,
  to: null
})


const handleExportClick = async () => {

}


watch([selectedRange, selectedDate], async () => {
  if (!selectedRange.value.from && !selectedRange.value.to) {
    query.value.from = selectedDate.value?.toISOString()
    query.value.to = null
    return
  }
  query.value.from = selectedRange.value.from as string
  query.value.to = selectedRange.value.to as string
}, { deep: true })

</script>

<style scoped></style>