import type { IDevelopConfig } from "~/types/dto/uncategorized";
import { getTokenService } from "~/services/uncategorized/get.develop.config.service";
import { errorNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";

interface State extends Status {
  items: IDevelopConfig;
}

const state = reactive<State>({
  status: "pending",
  items: {} as IDevelopConfig,
});

export default function () {
  const { t } = useI18n();

  const getToken = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "pending";
    const { data, status, message } = await getTokenService();
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }
    state.items = data as IDevelopConfig;
    await onSuccess?.();
  };

  return {
    ...toRefs(state),
    getToken,
  };
}
