import type { Status } from "~/types/common/state.common";
import { cashback } from "~/services/report/cashback.service";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  uid: string;
}

const state = ref<State>({
  status: "pending",
  uid: "" as string,
});

export default function () {
  const { t } = useI18n();

  const cashBack = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.value.status = "loading";
    const { status, message } = await cashback({
      path: { uid: state.value.uid },
    });

    if (status === "error") {
      state.value.status = "completed";
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }
    state.value.status = "completed";
    ElNotification({ title: "Success", type: "success" });
    await onSuccess?.();
  };

  return {
    ...toRefs(state.value),
    cashBack,
  };
}
