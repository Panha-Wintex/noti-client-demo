import type { Status } from "~/types/common/state.common";
import { deleteSubAccount } from "~/services/subaccount/delete.service";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  uid: string;
}

const state = reactive<State>({
  status: "pending",
  uid: "" as string,
});

export default function () {
  const { t } = useI18n();

  const deleteSub = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "pending";
    const { status, message } = await deleteSubAccount({
      path: { uid: state.uid },
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    await onSuccess?.();
  };

  return {
    ...toRefs(state),
    deleteSub,
  };
}
