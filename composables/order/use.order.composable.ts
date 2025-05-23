import {
  errorNotification,
  successNotification,
  warningNotification,
} from "~/helpers/notification";
import { getOrderService } from "~/services/order/get.order.service";
import type { Status } from "~/types/common/state.common";
import type {
  OrderDetailDTO,
  OrderDTO,
  UpdateSlipDTO,
} from "~/types/dto/order/order.dto";
import type {
  PaginatedQuery,
  PaginatedResult,
} from "~/types/dto/pagination.dto";
import { getOrderByIdService } from "~/services/order/get.order.by.id.service";
import type { UploadUserFile } from "element-plus";
import { updateOrderSlipService } from "~/services/order/update.order.slip.service";
import { cancelOrderService } from "~/services/order/cancel.order.service";
import { getBankInfoService } from "~/services/order/get.bank.info.service";
import type { BankDTO, BankInfoDTO } from "~/types/dto/order/bank.dto";

interface State extends Status {
  uid: string;
  orders: PaginatedResult<OrderDTO>;
  order: OrderDetailDTO;
  query: PaginatedQuery;
  document?: UploadUserFile[] | null;
  paymentMethodUid: string;
  banks: BankDTO[];
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    uid: "",
    status: "loading",
    orders: {} as PaginatedResult<OrderDTO>,
    order: {} as OrderDetailDTO,
    query: {
      limit: 10,
      page: 1,
    },
    document: [],
    paymentMethodUid: "",
    banks: [],
  });

  const reset = () => {
    state.document = [];
    state.paymentMethodUid = "";
  };

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getOrderService({
      query: state.query,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }

    if (data) {
      state.orders = data;
    }

    await onSuccess?.();
  };

  const getById = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.order = {} as OrderDetailDTO;
    state.status = "loading";
    const { data, status, message } = await getOrderByIdService({
      path: { uid },
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }
    state.order = data as OrderDetailDTO;
    state.paymentMethodUid = data?.payment_method?.uid ?? "";
    await onSuccess?.();
  };

  const updateOrderSlip = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    // if(!state.paymentMethodUid){
    //   warningNotification({ title: t('Reminder'), message: 'Make sure to select payment method to update'})
    //   return
    // }

    const slipUploaded = state.document && state.document.length > 0;

    if (!slipUploaded) {
      warningNotification({
        title: t("Reminder"),
        message: "Make sure to upload slip to update",
      });
      return;
    }

    state.status = "loading";
    const payload: UpdateSlipDTO = {
      //@ts-ignore
      slip_image: state.document[0]?.response?.data[0]?.filePath as string,
    };

    if (state.paymentMethodUid) {
      payload.payment_method_uid = state.paymentMethodUid;
    }

    const { data, status, message } = await updateOrderSlipService({
      path: { uid },
      payload,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }

    await onSuccess?.();
    successNotification({
      title: t("notification.updated_successfully"),
      message: "Invoice Slip has been updated! ",
    });
  };

  const cancel = async (
    uid: string,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    state.status = "loading";
    const { status, message } = await cancelOrderService({ path: { uid } });
    state.status = "completed";

    if (status === "error") {
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }

    await onSuccess?.();
    successNotification({
      title: "Canceled Successfully",
      message: "Order has been canceled! ",
    });
  };

  const getBankInfo = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getBankInfoService();
    state.status = "completed";

    if (status === "error") {
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }

    if (data) {
      state.banks = data.bank;
    }

    await onSuccess?.();
  };

  return {
    ...toRefs(state),
    get,
    getById,
    updateOrderSlip,
    cancel,
    reset,
    getBankInfo,
  };
}
