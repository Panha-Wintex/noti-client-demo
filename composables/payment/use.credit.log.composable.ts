
import { ErrorNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";
import type { PaginatedQuery, PaginatedResult } from "~/types/dto/pagination.dto";
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import type { CreditLogDTO } from "~/types/dto/payment/payment.dto";
import { getCreditLogService } from "~/services/payment/get.credit.log.service";

interface State extends Status {
  creditLogs: PaginatedResult<CreditLogDTO>
  query: PaginatedQuery
}

const state = reactive<State>({
  status: "pending",
  creditLogs: {} as PaginatedResult<CreditLogDTO>,
  query: {
    limit: 10,
    page: 1,
  } 
});

export default function () {
  const { t } = useI18n()

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getCreditLogService({ query: state.query })
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }
    
    if(data){
      state.creditLogs = data
    }
    
    await onSuccess?.()
  }

  watch(
    () => state.query,
    useDebounceFn(async () => await get(), DEFAULT_DEBOUNCE_MS), 
    { deep: true }
  );

  return {
    ...toRefs(state),
    get
  };
}