import type { Status } from "~/types/common/state.common";
import type { CardReport } from "~/types/dto/report";
import { getQuickCardService } from "~/services/report/get.quick.card.service";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  card: CardReport;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",
    card: {
      total_contact: 0,
      total_success: 0,
      total_fail: 0,
      total_pending: 0,
    } as CardReport,
  });

  const getData = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getQuickCardService();
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.card = data as CardReport;
    await onSuccess?.();
  };

  return {
    ...toRefs(state),
    getData,
  };
}
