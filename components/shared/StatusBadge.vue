<template>
  <div v-if="variantStyle" :class="`flex justify-center gap-1 items-center rounded-full py-1 px-2 my-1 w-full outline ${variantStyle.class}`">
    <div>
      <component :is="variantStyle.icon" class="w-3.5 h-3.5"/>
    </div>
    <SharedTypography tag="p" variant="body-extra-small" weight="normal" :label="label"/>
  </div>
</template>

<script setup lang="ts">
import type { BadgeStatus } from '~/types/common/status.badge.common';
import RoundCheckMark from '../icons/RoundCheckMark.vue';
import Time from '../icons/Time.vue';
import Warning from '../icons/Warning.vue';
import No from '../icons/No.vue';

interface Props {
  variant: BadgeStatus
  label: string
}

const props = defineProps<Props>()

const variantStyles = {
  completed: {
    class: 'bg-success/10 text-success outline-success/40',
    icon: RoundCheckMark
  },
  error: {
    class: 'bg-error/70 text-white outline-error/90',
    icon: Warning
  },
  pending: {
    class: 'bg-info/10 text-info outline-info/40',
    icon: Time
  },
  scheduled: {
    class: 'bg-purple-500/10 text-purple-500 outline-purple-500/40',
    icon: Time
  },
  expired: {
    class: 'bg-secondary-500/10 text-secondary-500 outline-secondary-500/40',
    icon: Time
  },
  cancelled: {
    class: 'bg-error/10 text-error outline-error/40',
    icon: No
  }
}

const variantStyle = computed(() => {
  return variantStyles[props.variant] || null
})

</script>