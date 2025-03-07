import { getSenderService } from '~/services/sending/get.sender.service';
import type { Status } from '~/types/common/state.common';
import type { PaginatedQuery, PaginatedResult } from '~/types/dto/pagination.dto';
import type { SenderDTO, SenderQuery } from '~/types/dto/sending/sender.dto';
import { useDebounceFn } from '@vueuse/core';

interface State extends Status {
  query: SenderQuery
  senders: PaginatedResult<SenderDTO>
}

const state = reactive<State>({
  status: "pending",
  query: {
    limit: 10,
    page: 1
  } as SenderQuery,
  senders: {} as PaginatedResult<SenderDTO>
});

export default function (){
  const { t } = useI18n()

  const getSenders = async () => {
    const { data, status, message } = await getSenderService({query: state.query})
    
      if (status === "success") {
        state.senders = data as PaginatedResult<SenderDTO>
      } else if (status === "error") {
        ElNotification({
          title: t("something_wrong"),
          message: message,
          type: "error",
        });
      }
      state.status = "completed";
  };

  

watch(
  () => state.query,
  useDebounceFn(async () => {
    await getSenders();
  }, 500), // Adjust debounce time (500ms in this case)
  { deep: true }
);


  return {
    ...toRefs(state),
    getSenders
  };
}


