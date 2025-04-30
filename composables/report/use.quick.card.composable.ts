import type { Status } from "~/types/common/state.common";
import type { CardReport } from "~/types/dto/report";
import { getQuickCardService } from "~/services/report/get.quick.card.service";
import { ErrorNotification } from "~/helpers/notification";

interface State extends Status {
  card: CardReport;
}

const state = reactive<State>({
  status: "pending",
  card: {} as CardReport,
});

export default function () {
  const { t } = useI18n();

  const getData = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "pending";
    const { data, status, message } = await getQuickCardService();
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({ title: t("something_wrong"), message: message });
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
