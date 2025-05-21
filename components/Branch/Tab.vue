<template>
  <div class="grid grid-cols-2">
    <nuxt-link
      :to="localPath('/branch')"
      :class="[
        route.name == `branch___${locale}`
          ? 'bg-primary-400 text-white'
          : 'text-secondary-1000 border-y border-l',
        'w-full flex justify-center p-4 rounded-l-lg',
      ]"
    >
      <SharedTypography
        tag="p"
        variant="body-medium"
        :weight="'semibold'"
        :label="$t('user_big_text')"
      />
    </nuxt-link>
    <nuxt-link
      :to="localPath('/branch/credit')"
      :class="[
        route.name == `branch-credit___${locale}`
          ? 'bg-primary-400 text-white'
          : 'text-secondary-1000 border-y border-r',
        'w-full flex justify-center p-4 rounded-r-lg',
      ]"
    >
      <SharedTypography
        tag="p"
        variant="body-medium"
        :weight="'semibold'"
        :label="$t('credit')"
      />
    </nuxt-link>
  </div>
</template>
<script setup lang="ts">
const { locale } = useI18n();

const route = useRoute();
const localPath = useLocalePath();
</script>
