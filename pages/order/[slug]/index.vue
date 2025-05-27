<template>
  <SharedPanel class="space-y-2 !py-4">
    <div class="flex items-center justify-between">
      <NuxtLink
        :to="localePath('/order')"
        class="flex items-center gap-4 cursor-pointer"
      >
        <IconsLongRightArrow class="rotate-180 text-black" />
        <SharedTypography
          weight="medium"
          tag="h1"
          variant="body-extra-medium"
          :label="$t('back')"
        />
      </NuxtLink>
      <div class="flex justify-end items-center gap-x-3">
        <NuxtLink
          :to="localePath(`/order/${uid}/print`)"
          target="_blank"
          v-if="order?.status == 'APPROVED'"
        >
          <ElButton>
            <div class="flex items-center gap-2">
              <IconsPrint />
              <SharedTypography
                tag="p"
                variant="body-small"
                :label="$t('print')"
              />
            </div>
          </ElButton>
        </NuxtLink>

        <ElButton
          v-if="order?.status.toLowerCase() === 'pending'"
          @click="handleCancelClick"
          :color="'#f04438'"
        >
          <div class="flex items-center gap-2 text-white">
            <IconsNo />
            <SharedTypography tag="p" variant="body-small" :label="$t('cancel')" />
          </div>
        </ElButton>
      </div>
    </div>
  </SharedPanel>
  <div class="max-w-[700px] mx-auto bg-white p-6 rounded-xl mt-6">
    <OrderDetailContent
      @orderInfo="
        (req) => {
          order = req;
        }
      "
    />
  </div>
</template>

<script setup lang="ts">
import No from "~/components/icons/No.vue";
import useOrderComposable from "~/composables/order/use.order.composable";
import type { OrderDetailDTO } from "~/types/dto/order/order.dto";

const route = useRoute();
const localePath = useLocalePath();
const router = useRouter();
const { t } = useI18n();
const { cancel } = useOrderComposable();
const useAlertDialog = useAlertDialogStore();
const {
  variants,
  header: alertDialogHeader,
  onConfirm,
  isAlertDialogOpen,
  confirmBtnLabel,
} = storeToRefs(useAlertDialog);

const uid = route.params.slug as string;
const order = ref<OrderDetailDTO>();

const handleCancelClick = () => {
  variants.value = "delete";
  alertDialogHeader.value.title = t('notification.cancel_order');
  alertDialogHeader.value.icon = No;
  onConfirm.value = async () =>
    await cancel(uid, async () => {
      await router.push(localePath(`/order`));
    });
  confirmBtnLabel.value = "Cancel";
  isAlertDialogOpen.value = true;
};
</script>

<style scoped></style>
