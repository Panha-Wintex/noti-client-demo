
import { errorNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import type { PaymentMethodDTO, PaymentMethodQuery } from "~/types/dto/payment/payment.dto";
import { getPaymentMethodService } from "~/services/payment/get.payment.method.service";

interface State extends Status {
  paymentMethods: PaginatedResult<PaymentMethodDTO>
  query: PaymentMethodQuery
}

const state = reactive<State>({
  status: "pending",
  paymentMethods: {} as PaginatedResult<PaymentMethodDTO>,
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
    const { data, status, message } = await getPaymentMethodService({ query: state.query })
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }
    
    if(data){
      state.paymentMethods = data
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