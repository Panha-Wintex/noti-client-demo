import { defineStore } from "pinia";
import { ref } from "vue";

export const useTemplateStore = defineStore('template', () => {
  const isOpen = ref<boolean>(true)

  return { isOpen }
});