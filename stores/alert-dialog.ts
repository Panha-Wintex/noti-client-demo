import { defineStore } from "pinia";
import { ref } from "vue";

interface Header {
  title: string | null
  icon: Component |  null
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'pending' | null
}

type AlertDialogVariant = 'success' | 'warning' | 'error' | null

export const useAlertDialogStore = defineStore('alert-dialog', () => {
  const isModalOpen = ref<boolean>(false)
  const variants = ref<AlertDialogVariant>()
  const header = reactive<Header>({
    title: null,
    icon: null,
    color: null
  })
  const description = ref<string |  null>(null)
  const onConfirm = ref<() => Promise<void>>(async () => {})
  const onCancel = ref<() => Promise<void>>(async () => {})

  const onClosed = async() => {
    header.title = null
    header.icon = null
    header.color = null
    description.value = null
    onConfirm.value = async() => {}
    onCancel.value = async() => {}
  }
  const onOpen = async() => {}
  const onOpenAutoFocus = async() => {}
  const onOpened = async() => {}
  const onClose = async() => {}
  const onCloseAutoFocus = async() => {}

  return { 
    isModalOpen,
    variants,
    header,
    description,
    onClosed,
    onOpen,
    onOpenAutoFocus,
    onOpened,
    onClose,
    onCloseAutoFocus
  }
});