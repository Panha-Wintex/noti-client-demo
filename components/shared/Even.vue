<template>
  <el-dialog
    v-model="dialogTableVisible"
    id="swiper-dialog"
    class="h-auto max-md:min-w-[360px] md:min-w-[600px] -mt-10"
  >
    <ClientOnly>
      <swiper-container
        ref="containerRef"
        :pagination="true"
        :pagination-clickable="true"
        :autoHeight="true"
        :autoplay="{
          delay: 3000,
        }"
      >
        <swiper-slide
          v-for="(slide, idx) in config.banner"
          :key="idx"
          :class="{
            'max-md:min-w-[300px] max-lg:min-w-[500px] lg:h-auto':
              slide.type == 'IMAGE',
          }"
        >
          <div
            v-if="slide.type == 'TEXT'"
            class="flex flex-col justify-center items-center gap-y-4 px-6 pb-8"
          >
            <shared-typography
              tag="span"
              variant="headline-6"
              weight="medium"
              class="text-red-500"
              :label="$t('announce')"
            />
            <shared-typography
              tag="span"
              variant="body-medium"
              weight="medium"
              class="text-secondary-700 align-middle"
              :label="`${locale == 'en' ? slide.text_en : slide.text}`"
            />
          </div>

          <div v-else class="mx-auto lg:px-6 pb-8">
            <img
              :src="`${locale == 'en' ? slide.image_en : slide.image}`"
              class="rounded-xl"
            />
          </div>
        </swiper-slide>
      </swiper-container>
    </ClientOnly>
  </el-dialog>
</template>

<script lang="ts" setup>
import { useWebConfigComposable } from '~/composables/web-config/use.web.config.composable';

const { locale } = useI18n();

const dialogTableVisible = ref(true);
const containerRef = ref(null);
const { config } = await useWebConfigComposable()

onMounted(() => {
  dialogTableVisible.value = config.banner.length > 0;
});
</script>

<style lang="css">
swiper-slide {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 18px;
  font-size: 4rem;
  font-weight: bold;
  font-family: "Roboto", sans-serif;
}
#swiper-dialog.el-dialog {
  padding: 25px 0 0 0 !important;
}
</style>
