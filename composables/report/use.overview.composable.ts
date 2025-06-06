import type { Status } from "~/types/common/state.common";
import type { IGetOverview } from "~/types/dto/report";
import { getOverview } from "~/services/report/get.overview.service";
import { errorNotification } from "~/helpers/notification";

interface State extends Status {
  item: IGetOverview;
  uid: string;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",
    uid: "" as string,
    item: {} as IGetOverview,
  });

  const getData = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getOverview({
      path: { uid: state.uid },
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.item = data as IGetOverview;
    await onSuccess?.();
  };

  return {
    ...toRefs(state),
    getData,
  };
}
