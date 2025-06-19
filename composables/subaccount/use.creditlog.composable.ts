import type { Status } from "~/types/common/state.common";
import type { IGetCreditLog, SubAccountQuery } from "~/types/dto/subaccount";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import { getCreditLogService } from "~/services/subaccount/get.creditlog.service";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  query: SubAccountQuery;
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
    state.status = "loading";
    const { data, status, message } = await getCreditLogService({
      query: state.query,
    });

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      state.status = "completed";
      return;
    }
    state.credit = data as PaginatedResult<IGetCreditLog>;
    state.status = "completed";
    await onSuccess?.();
  };

  return {
    ...toRefs(state),
    getData,
  };
}
