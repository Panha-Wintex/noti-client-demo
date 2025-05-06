import type { Status } from "~/types/common/state.common";
import type { CardReport } from "~/types/dto/report";
import { getOTPCardService } from "~/services/report/get.otp.card.service";
import { errorNotification } from "~/helpers/notification";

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
    const { data, status, message } = await getOTPCardService();
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t("something_wrong"), message: message });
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
