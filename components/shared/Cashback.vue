<template>
  <SharedButton
    v-if="props.status && cashback"
    :loading="useCashback.status.value == 'loading'"
    @click="
      () => {
        useCashback.uid.value = props.uid;
        useCashback.cashBack(async () => {
          cashback = false;
          emit('success');
        });
      }
    "
  >
    <div class="flex items-center justify-center">
      <IconsCoinNoBG />
      <SharedTypography :label="$t('cashback')" weight="medium" tag="p" variant="body-small" />
    </div>
  </SharedButton>
  <div v-else class="py-3 px-2 flex items-center justify-center space-x-2 rounded-lg border border-1 border-secondary-200 w-full">
    <el-icon color="#98A2B3" :size="20"><CircleCheck /></el-icon>
    <shared-typography tag="span" variant="body-small" weight="semibold" :label="$t('refunded')" class="text-secondary-550" />
  </div>
</template>
<script setup lang="ts">
import { CircleCheck } from "@element-plus/icons-vue";
import useCashbackComposable from "~/composables/report/use.cashback.composable";

const props = defineProps({
  status: {
    type: Boolean,
    required: true,
  },
  uid: {
    type: String,
    required: true,
  },
});
const emit = defineEmits(["success"]);
const cashback = ref<boolean>(true);
cashback.value = props.status;

const useCashback = useCashbackComposable();
</script>
