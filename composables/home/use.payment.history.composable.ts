import type { Item } from "~/types/common/select.common";
import type { Status } from "~/types/common/state.common";

interface State extends Status {
  search: string
  selectedRow: Item | null
  currentPage: number
}

export default function (){
  const { t } = useI18n()
  const state = reactive<State>({
    status: "pending",
    search: '',
    selectedRow: null,
    currentPage: 1
  });

  return {
    ...toRefs(state)
  };
}
