import type { Status } from "~/types/common/state.common";
import type { IGetCreditLog, SubacountQeury } from "~/types/dto/subaccount";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import { getCreditLogService } from "~/services/subaccount/get.creditlog.service";
import { useDebounceFn } from "@vueuse/core";
import { errorNotification } from "~/helpers/notification";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

interface State extends Status {
  query: SubacountQeury;
  credit: PaginatedResult<IGetCreditLog>;
}

const state = reactive<State>({
  status: "pending",
  credit: {} as PaginatedResult<IGetCreditLog>,
  query: {
    limit: 10,
    page: 1,
    action: "ADD",
  },
});

export default function () {
  const { t } = useI18n();

  const getData = async (
    onSuccess: Function = () => {},
    onError?: () => Promise<void>
  ) => {
    state.status = "pending";
    const { data, status, message } = await getCreditLogService({
      query: state.query,
    });

    if (status === "error") {
      errorNotification({ title: t("something_wrong"), message: message });
      await onError?.();
      state.status = "completed";
      return;
    }
    state.credit = data as PaginatedResult<IGetCreditLog>;
    state.status = "completed";
  };

  return {
    ...toRefs(state),
    getData,
  };
}
