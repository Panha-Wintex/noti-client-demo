import type { Status } from "~/types/common/state.common";
import type { QuickReport } from "~/types/dto/report";
import type {
  PaginatedResult,
  PaginatedQuery,
} from "~/types/dto/pagination.dto";
import { getQuickReportService } from "~/services/report/get.quick.service";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  query: PaginatedQuery;
  report: PaginatedResult<QuickReport>;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",
    report: {} as PaginatedResult<QuickReport>,
    query: {
      limit: 10,
      page: 1,
    },
  });

  const getData = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "pending";
    const { data, status, message } = await getQuickReportService({
      query: state.query,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.report = data as PaginatedResult<QuickReport>;
    await onSuccess?.();
  };

  return {
    ...toRefs(state),
    getData,
  };
}
