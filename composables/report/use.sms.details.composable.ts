import type { Status } from "~/types/common/state.common";
import type { IGetContactInfo } from "~/types/dto/report";
import type {
  PaginatedResult,
  PaginatedQuery,
} from "~/types/dto/pagination.dto";
import { getSmsDetails } from "~/services/report/sms.details.service";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  query: PaginatedQuery;
  uid: string;
  sms: PaginatedResult<IGetContactInfo>;
}

export default function () {
  const state = reactive<State>({
    status: "pending",
    sms: {} as PaginatedResult<IGetContactInfo>,
    uid: "" as string,
    query: {
      limit: 10,
      page: 1,
    },
  });
  const getData = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getSmsDetails({
      path: { uid: state.uid },
      query: state.query,
    });

    if (status === "error") {
      state.status = "completed";
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.sms = data as PaginatedResult<IGetContactInfo>;
    state.status = "completed";
    await onSuccess?.();
  };

  return {
    ...toRefs(state),
    getData,
  };
}
