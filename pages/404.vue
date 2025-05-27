<template>
  <div class="flex flex-col justify-center items-center">
    <img src="/public/images/404.png" alt="404" class="w-[500px] h-[500px]" />
    <shared-typography
      tag="p"
      variant="body-extra-medium"
      weight="semibold"
      :label="`Oops!`"
    />
    <shared-typography
      tag="p"
      variant="body-small"
      :label="$t('something_went_wrong')"
    />

    <ElButton class="!bg-primary !text-white mt-4" @click="handleReturnClick">
      <div class="flex gap-2 items-center">
        <IconsReturn class="mb-1" />
        <shared-typography
          class="py-2"
          tag="p"
          variant="body-small"
          :label="$t('return_to_dashboard')"
        />
      </div>
    </ElButton>
  </div>
</template>

<script setup lang="ts">
import { ElButton } from "element-plus";

definePageMeta({
  layout: false,
});
const localePath = useLocalePath();
const router = useRouter();

const handleReturnClick = () => {
  router.push(localePath("/home/dashboard"));
};
</script>

<style scoped></style>
