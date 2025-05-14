import type { Status } from "~/types/common/state.common";
import type { OTPReportDTO } from "~/types/dto/report";
import type {
  PaginatedResult,
  PaginatedQuery,
} from "~/types/dto/pagination.dto";
import { getOTPReportService } from "~/services/report/get.otp.service";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  query: PaginatedQuery;
  report: PaginatedResult<OTPReportDTO>;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",
    report: {} as PaginatedResult<OTPReportDTO>,
    query: {
      limit: 10,
      page: 1,
    },
  });

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getOTPReportService({
      query: state.query,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.report = data as PaginatedResult<OTPReportDTO>;
    await onSuccess?.();
  };

  return {
    ...toRefs(state),
    get,
  };
}
