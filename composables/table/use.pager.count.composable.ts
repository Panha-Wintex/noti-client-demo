import { useWindowSize } from '@vueuse/core';
import { BREAKPOINT } from '~/utils/constants/screen.constant';

const pagerCount = ref<number>(6)

export default function () {
  const { width } = useWindowSize()

  watch(width, () => pagerCount.value = width.value <= BREAKPOINT.SM ? 3 : 6, { immediate: true })

  return { pagerCount }
}