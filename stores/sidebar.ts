import { defineStore } from "pinia";
import { ref } from "vue";

export const useSidebarStore = defineStore('sidebar', () => {
  const isOpen = ref<boolean>(true)

  return { isOpen }
});