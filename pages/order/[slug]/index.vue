<template>
  <SharedPanel class="space-y-4">
    <div class="flex items-center justify-between ">
      <div class="flex items-center gap-4 cursor-pointer" @click="handleBackClick">
        <IconsLongRightArrow class="rotate-180 text-black"/>
        <SharedTypography weight="medium" tag="h1" variant="body-extra-medium" :label="$t('back')" />
      </div>
      <div>
        <ElButton @click="handlePrintClick">
         <div class="flex items-center gap-2">
          <IconsPrint/>
          <SharedTypography tag="p" variant="body-small" :label="$t('print')" />
         </div>
        </ElButton>
      </div>
    </div>
    <OrderDetailContent/>
  </SharedPanel>
</template>

<script setup lang="ts">
import { errorNotification } from '~/helpers/notification'

const route = useRoute()
const localePath = useLocalePath();
const router = useRouter()
const uid = route.params.slug as string

const handleBackClick = () => {
  router.push(localePath('/order'))
}

const handlePrintClick = () => {
  if(!route.params.slug){
    errorNotification({title: 'Order not Found!'})
    return 
  }
  router.push(localePath(`/order/${uid}/print`))
}

</script>

<style scoped>

</style>