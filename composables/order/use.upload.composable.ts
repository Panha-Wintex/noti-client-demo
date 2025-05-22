import { errorNotification, successNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";
import { updateOrderSlipService } from "~/services/order/update.order.slip.service";
import type { UpdateSlipDTO } from "~/types/dto/order/order.dto";

interface State extends Status {
  payload: UpdateSlipDTO;
  uid: string;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",
    uid: "",
    payload: {} as UpdateSlipDTO,
  });

  const uploadSlip = async (
    onSuccess: Function = () => {},
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";

    const { message, status } = await updateOrderSlipService({
      path: { uid: state.uid },
      payload: state.payload,
    });

    if (status === "error") {
      state.status = "completed";

      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }
    successNotification({
      title: t("notification.updated_successfully"),
      message: "Payment method has been updated!",
    });

    state.status = "completed";
    await onSuccess();
  };

  return { ...toRefs(state), uploadSlip };
}
