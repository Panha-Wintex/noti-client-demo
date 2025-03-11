import { defineStore } from "pinia";
import { ref } from "vue";

interface Header {
  title: string | null
  icon: Component |  null
}

type AlertDialogVariant = 'success-view' | 'unsaved-changes' | 'delete' | null

export const useAlertDialogStore = defineStore('alert-dialog', () => {
  const isAlertDialogOpen = ref<boolean>(false)
  const variants = ref<AlertDialogVariant>()
  const header = reactive<Header>({
    title: null,
    icon: null,
  })
  const description = ref<string |  null>(null)
  const onConfirm = ref<() => Promise<void>>(async () => {})
  const onCancel = ref<() => Promise<void>>(async () => {})

  const onClosed = async() => {
    header.title = null
    header.icon = null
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
    isAlertDialogOpen,
    variants,
    header,
    description,
    onConfirm,
    onCancel,
    onClosed,
    onOpen,
    onOpenAutoFocus,
    onOpened,
    onClose,
    onCloseAutoFocus
  }
});