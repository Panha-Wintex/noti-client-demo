import { defineStore } from "pinia";
import { ref } from "vue";

interface Header {
  title: string | null
  icon: Component |  null
  color?: 'info' | 'success' | 'error' | 'warning' | null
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
  const width = ref<string>('440px')
  const height = ref<string>('auto')
  const loading = ref<boolean>(false)
  const componentProps = ref({})

  const onClosed = async() => {
    await resetData.value()
    isEdit.value = false
    header.title = null
    header.icon = null
    header.color = null
    body.value = null
    footer.value = null
    width.value = '440px'
    height.value = 'auto'
    componentProps.value = {}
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
    height,
    width,
    footer,
    resetData,
    loading,
    componentProps,
    onClosed,
    onOpen,
    onOpenAutoFocus,
    onOpened,
    onClose,
    onCloseAutoFocus
  }
});