import type { Status } from "~/types/common/state.common";
import type { OTPQuery, OTPReport } from "~/types/dto/report";
import type {
  PaginatedResult,
  PaginatedQuery,
} from "~/types/dto/pagination.dto";
import { getOTPReportService } from "~/services/report/get.otp.service";
import { useDebounceFn } from "@vueuse/core";
import { errorNotification } from "~/helpers/notification";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

interface State extends Status {
  query: PaginatedQuery;
  senders: PaginatedResult<OTPReport>;
}

const state = reactive<State>({
  status: "pending",
  senders: {} as PaginatedResult<OTPReport>,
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
    const { data, status, message } = await getOTPReportService({
      query: state.query,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t("something_wrong"), message: message });
      await onError?.();
      return;
    }

    state.senders = data as PaginatedResult<OTPReport>;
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
