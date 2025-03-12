import { defineStore } from "pinia";
import { ref } from "vue";

interface Header {
  title: string | null
  icon: Component |  null
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'pending' | null
}

export const useDialogStore = defineStore('dialog', () => {
  const isDialogOpen = ref<boolean>(false)
  const isEdit = ref<boolean>(false)
  const header = reactive<Header>({
    title: null,
    icon: null,
    color: null
  })
  const body = ref<Component | null>(null)
  const footer = ref<Component | null>(null)
  const resetData = ref< () => void | Promise<void> >(() => {})

  const onClosed = async() => {
    await resetData.value()
    isEdit.value = false
    header.title = null
    header.icon = null
    body.value = null
    footer.value = null
  }
  const onOpen = async() => {}
  const onOpenAutoFocus = async() => {}
  const onOpened = async() => {}
  const onClose = async() => {}
  const onCloseAutoFocus = async() => {}

  return { 
    isDialogOpen,
    isEdit,
    header,
    body,
    footer,
    resetData,
    onClosed,
    onOpen,
    onOpenAutoFocus,
    onOpened,
    onClose,
    onCloseAutoFocus
  }
});