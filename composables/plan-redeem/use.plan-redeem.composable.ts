import { errorNotification, successNotification } from "~/helpers/notification";
import { createCurrentPlanRedeemPurchase } from "~/services/plan-redeem/create.current.plan.redeem.purchase.service";
import { getCurrentPlanRedeemService } from "~/services/plan-redeem/get.current.plan-redeem.service";
import type { Status } from "~/types/common/state.common";
import type {
  CreatePlanRedeemPurchaseDTO,
  CurrentPlanRedeemDTO,
} from "~/types/dto/plan-redeem/plan-redeem.dto";

interface State extends Status {
  currentPlan: CurrentPlanRedeemDTO | null;
  uid: string;
}

const state = reactive<State>({
  status: "pending",
  currentPlan: null,
  uid: "",
});

export default function () {
  const { t } = useI18n();

  const getCurrentPlanRedeem = async () => {
    const { data, status, message } = await getCurrentPlanRedeemService();

    if (status === "success") {
      state.currentPlan = data as CurrentPlanRedeemDTO;
    } else if (status === "error") {
      ElNotification({
        title: "Something went wrong",
        message: message,
        type: "error",
      });
    }
    state.status = "completed";
  };

  const create = async (
    onSuccess?: (invoiceId: string) => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    state.status = "pending";

    if (!state.uid) {
      errorNotification({
        title: "Something went wrong",
        message: "Missing plan uid!",
      });
      return;
    }

    const payload: CreatePlanRedeemPurchaseDTO = {
      plan_uid: state.uid,
    };

    const { data, status, message } = await createCurrentPlanRedeemPurchase({
      payload,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    await onSuccess?.(data?.invoice_uid as string);
    successNotification({ title: "Purchased Successfully" });
  };

  return {
    ...toRefs(state),
    getCurrentPlanRedeem,
    create,
  };
}
