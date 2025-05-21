import { getCreditReportService } from "~/services/dashboard/get.credit.report.service";
import type { Status } from "~/types/common/state.common";
import type {
  CreditReportDTO,
  CreditReportQuery,
} from "~/types/dto/credit.report.dto";

interface State extends Status {
  query: CreditReportQuery;
  report: CreditReportDTO;
}

export default function () {
  const { t } = useI18n();
  const state = reactive<State>({
    status: "pending",
    query: {} as CreditReportQuery,
    report: {} as CreditReportDTO,
  });

  const get = async (
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    const { data, status, message } = await getCreditReportService({
      query: state.query,
    });

    if (status === "success") {
      state.report = data as CreditReportDTO;
      await onSuccess?.();
    } else if (status === "error") {
      await onError?.();
      ElNotification({
        title: "Something went wrong",
        message: message,
        type: "error",
      });
    }
    state.status = "completed";
  };

  return {
    ...toRefs(state),
    get,
  };
}
