import type { Status } from "~/types/common/state.common";
import type { ICreateSubaccount } from "~/types/dto/subaccount";
import { createSubaccount } from "~/services/subaccount/create.subasscount.service";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  form: ICreateSubaccount;
}

const state = reactive<State>({
  status: "pending",
  form: {} as ICreateSubaccount,
});

export default function () {
  const { t } = useI18n();

  const create = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await createSubaccount({
      payload: state.form,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    await onSuccess?.();
  };

  const resetForm = () => {
    state.form.email = "";
    state.form.password = "";
    state.form.confirmPassword = "";
    state.form.fullName = "";
    state.form.phone = "";
    state.form.type = "PEOPLE";
    state.form.group_name = "";
    state.form.country_code_uid = "";
  };

  return {
    ...toRefs(state),
    create,
    resetForm,
  };
}
