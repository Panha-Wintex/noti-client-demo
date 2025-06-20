import type { Status } from "~/types/common/state.common";
import type { changeStatus } from "~/types/dto/subaccount";
import { updateStatus } from "~/services/subaccount/update.status.service";
import { errorNotification, successNotification } from "~/helpers/notification";

interface State extends Status {
  form: changeStatus;
  uid: string;
}

const state = reactive<State>({
  status: "pending",
  uid: "" as string,
  form: {} as changeStatus,
});

export default function () {
  const { t } = useI18n();

  const update = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { status, message } = await updateStatus({
      payload: state.form,
      path: { uid: state.uid },
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      state.status = "completed";
      return;
    }

    await onSuccess?.();
    successNotification({
      title: t("notification.updated_successfully"),
    });
  };

  return {
    ...toRefs(state),
    update,
  };
}
