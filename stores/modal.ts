import { defineStore } from "pinia";
import { ref } from "vue";

export const useModalStore = defineStore('modal', () => {
  const isModalOpen = ref<boolean>(false)
  const isEdit = ref<boolean>(false)
  const header = ref<Component | null>(null)
  const body = ref<Component | null>(null)
  const footer = ref<Component | null>(null)

  return { 
    isModalOpen,
    isEdit,
    header,
    body,
    footer
  }
});