import type { Status } from "~/types/common/state.common";
import type { IGetSubacount } from "~/types/dto/subaccount";
import type {
  PaginatedResult,
  PaginatedQuery,
} from "~/types/dto/pagination.dto";
import { getSubAccountService } from "~/services/subaccount/get.subaccount.service";
import { useDebounceFn } from "@vueuse/core";
import { errorNotification } from "~/helpers/notification";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";

interface State extends Status {
  query: PaginatedQuery;
  account: PaginatedResult<IGetSubacount>;
}

const state = reactive<State>({
  status: "pending",
  account: {} as PaginatedResult<IGetSubacount>,
  query: {
    limit: 10,
    page: 1,
  },
});

export default function () {
  const { t } = useI18n();

  const getData = async (
    onSuccess: Function = () => {},
    onError?: () => Promise<void>
  ) => {
    state.status = "pending";
    const { data, status, message } = await getSubAccountService({
      query: state.query,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }
    state.account = data as PaginatedResult<IGetSubacount>;
    onSuccess(state.account.data.items);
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
