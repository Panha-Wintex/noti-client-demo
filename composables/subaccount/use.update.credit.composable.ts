import type { Status } from "~/types/common/state.common";
import type { IAddCredit } from "~/types/dto/subaccount";
import { updateCredit } from "~/services/subaccount/update.credit.service";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  form: IAddCredit;
  uid: string;
}

const state = reactive<State>({
  status: "pending",
  uid: "" as string,
  form: {} as IAddCredit,
});

export default function () {
  const { t } = useI18n();

  const update = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { status, message } = await updateCredit({
      payload: {
        credit: parseInt(`${state.form.credit}`),
        description: state.form.description,
      },
      path: { uid: state.uid },
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    await onSuccess?.();
    reForm();
  };

  const reForm = () => {
    state.uid = "";
    state.form.credit = "";
    state.form.description = "";
  };

  return {
    ...toRefs(state),
    reForm,
    update,
  };
}
