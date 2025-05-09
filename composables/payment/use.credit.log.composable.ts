
import { errorNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";
import type { PaginatedQuery, PaginatedResult } from "~/types/dto/pagination.dto";
import type { CreditLogDTO } from "~/types/dto/payment/payment.dto";
import { getCreditLogService } from "~/services/payment/get.credit.log.service";

interface State extends Status {
  creditLogs: PaginatedResult<CreditLogDTO>
  query: PaginatedQuery
}

export default function () {
  const { t } = useI18n()

  const state = reactive<State>({
    status: "pending",
    creditLogs: {} as PaginatedResult<CreditLogDTO>,
    query: {
      limit: 10,
      page: 1,
    } 
  });

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getCreditLogService({ query: state.query })
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }
    
    if(data){
      state.creditLogs = data
    }
    
    await onSuccess?.()
  }

  return {
    ...toRefs(state),
    get
  };
}