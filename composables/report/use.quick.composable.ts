import type { Status } from "~/types/common/state.common";
import type { QuickReport } from "~/types/dto/report";
import type {
  PaginatedResult,
  PaginatedQuery,
} from "~/types/dto/pagination.dto";
import { getQuickReportService } from "~/services/report/get.quick.service";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  query: PaginatedQuery;
  senders: PaginatedResult<QuickReport>;
}

const state = reactive<State>({
  status: "pending",
  senders: {} as PaginatedResult<QuickReport>,
  query: {
    limit: 10,
    page: 1,
  },
});

export default function () {
  const { t } = useI18n();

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
      errorNotification({ title: t("something_wrong"), message: message });
      await onError?.();
      return;
    }

    state.senders = data as PaginatedResult<QuickReport>;
    await onSuccess?.();
  };

  watch(
    () => state.query,
    useDebounceFn(async () => await getData(), DEFAULT_DEBOUNCE_MS),
    { deep: true }
  );

  return {
    ...toRefs(state),
    getData,
  };
}
