
import { ErrorNotification, SuccessNotification } from "~/helpers/notification";
import { getOrderService } from "~/services/order/get.order.service";
import type { Status } from "~/types/common/state.common";
import type { OrderDetailDTO, OrderDTO, UpdateSlipDTO } from "~/types/dto/order/order.dto";
import type { PaginatedQuery, PaginatedResult } from "~/types/dto/pagination.dto";
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import { getOrderByIdService } from "~/services/order/get.order.by.id.service";
import type { UploadUserFile } from "element-plus";
import { updateOrderSlipService } from "~/services/order/update.order.slip.service";
import { cancelOrderService } from "~/services/order/cancel.order.service";

interface State extends Status {
  uid: string
  orders: PaginatedResult<OrderDTO>
  order: OrderDetailDTO
  query: PaginatedQuery
  document?: UploadUserFile[] | null;
  paymentMethodUid: string 
}

const state = reactive<State>({
  uid: '',
  status: "pending",
  orders: {} as PaginatedResult<OrderDTO>,
  order: {} as OrderDetailDTO,
  query: {
    limit: 10,
    page: 1
  },
  document: [],
  paymentMethodUid: ''
}); 

export default function () {
  const { t } = useI18n()

  const reset = () => {
    state.document = []
    state.paymentMethodUid = ''
  }

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getOrderService({ query: state.query })
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }
    
    if(data){
      state.orders = data
    }
    
    await onSuccess?.()
  }

  const getById = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.order = {} as OrderDetailDTO
    state.status = 'pending'
    const { data, status, message } = await getOrderByIdService({ path: { uid: state.uid } })
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }
    state.order = data as OrderDetailDTO
    state.paymentMethodUid = data?.payment_method_uid ?? ''
    await onSuccess?.()
  } 

  const updateOrderSlip = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {

    const slipUploaded = state.document && state.document.length > 0

    if(!slipUploaded){
      ErrorNotification({ title: t('something_wrong'), message: 'Slip not found. Please upload an invoice slip to update'})
      return
    }

    state.status = 'pending'
    const payload: UpdateSlipDTO = {
      //@ts-ignore
      slip_image: state.document[0]?.response?.data[0]?.filePath as string,
      payment_method_uid: state.paymentMethodUid
    }

    const { data, status, message } = await updateOrderSlipService({ path: { uid }, payload })
    state.status = "completed";

    if (status === "error") {
      //ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }
    
    await onSuccess?.()
    SuccessNotification({ title: 'Updated Successfully', message: 'Invoice Slip has been updated! ' })
  }

  const cancel = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {

    state.status = 'pending'
    const { status, message } = await cancelOrderService({ path: { uid }})
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }
    
    await onSuccess?.()
    SuccessNotification({ title: 'Canceled Successfully', message: 'Order has been canceled! ' })
  }

  watch(
    () => state.query,
    useDebounceFn(async () => await get(), DEFAULT_DEBOUNCE_MS), 
    { deep: true }
  );

  return {
    ...toRefs(state),
    get,
    getById,
    updateOrderSlip,
    cancel,
    reset
  };
}