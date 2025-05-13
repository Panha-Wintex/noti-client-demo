import { useWindowSize } from '@vueuse/core';
import { BREAKPOINT } from '~/utils/constants/screen.constant';

export default function () {
  const { width } = useWindowSize()
  const pagerCount = ref<number>(7)
  // Ensure pagerCount is always an odd number between 5 and 21
  watch(width, () => {
    pagerCount.value = width.value <= BREAKPOINT.SM ? 5 : 7
  }, { immediate: true })

  return { pagerCount }
}