<template>
  <SharedPanel>
    <div class="flex flex-col md:flex-row md:justify-between md:items-center pb-4">
      <SharedTypography :label="$t('sms.otp_listing')" weight="bold" tag="h1" variant="body-extra-medium" />
      <div class="flex md:justify-end gap-4">
        <SharedInput :prefixIcon="Search" v-model="useOTPProject.query.value.q" class="!w-[280px]" />
        <SharedButton @click="handleAddClick">
          <div class="flex gap-2 items-center">
            <IconsPlus/>
            <SharedTypography :label="$t('add_new')"  weight="medium" tag="p" variant="body-small" />
          </div>
        </SharedButton>
      </div>
    </div>
    <OtpTable
      :data="useOTPProject.otpProjects.value.items" 
      @edit="handleEditClick" 
      @delete="handleDeleteClick"
      @status-change="handleStatusChange"
      @sort-change="handleSortChange"
    />
    <SharedPagination 
      v-show="useOTPProject.otpProjects.value.items.length > 0"
      v-model:currentPage="useOTPProject.query.value.page" 
      v-model:rows="useOTPProject.query.value.limit"
      :pageSize="useOTPProject.query.value.limit" 
      :total="useOTPProject.otpProjects.value.total"
    />
  </SharedPanel>
</template>

<script setup lang="ts">
import No from '~/components/icons/No.vue';
import Search from '~/components/icons/Search.vue';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import useOtpProjectComposable from '~/composables/otp-project/use.otp.project.composable';
import type { SortValue } from '~/types/common/table.common';

const useOTPProject = useOtpProjectComposable()
const router = useRouter()
const useAlertDialog = useAlertDialogStore()
const { variants, header: alertDialogHeader, onConfirm, isAlertDialogOpen, confirmBtnLabel } = storeToRefs(useAlertDialog)
const loaderStore = useLoaderStore()
const {loading} = storeToRefs(loaderStore)
const localePath = useLocalePath();

const handleAddClick = () => {
  router.push(localePath(`/sms/otp/create`))
}

const handleEditClick = (uid: string) => {
  router.push(localePath(`/sms/otp/create?uid=${uid}`))
}

const handleStatusChange = useDebounceFn((uid: string, status: boolean) => {
  useOTPProject.updateStatus(uid, status, async() => await useOTPProject.get())
}, DEFAULT_DEBOUNCE_MS)

const handleSortChange = (value: SortValue) => {
  useOTPProject.query.value.order = value.prop
  useOTPProject.query.value.sort = value.order === 'descending' ? 'desc' : 'asc'
}


const handleDeleteClick = (uid: string) => {
  variants.value = 'delete'
  alertDialogHeader.value.title = 'Are you sure you want to delete this OTP Project?'
  alertDialogHeader.value.icon = No
  onConfirm.value = async () => await useOTPProject.deleteById(uid, async () => await useOTPProject.get())
  confirmBtnLabel.value = 'Delete'
  isAlertDialogOpen.value = true
}

loading.value = true
await useOTPProject.get()
loading.value = false

watch(
  () => useOTPProject.query,
  useDebounceFn(async () => await useOTPProject.get(), DEFAULT_DEBOUNCE_MS),
  { deep: true }
);


</script>

<style scoped></style>