import { ErrorNotification } from "~/helpers/notification";
import { getUserService } from "~/services/user/get.user.service";
import type { Status } from "~/types/common/state.common";
import type { UserDTO } from "~/types/dto/user/user.dto";

interface State extends Status {
  user: UserDTO
}

const state = reactive<State>({
  status: "pending",
  user: {} as UserDTO
});

export default function () {
  const { t } = useI18n()

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getUserService()
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }
    state.user = data as UserDTO
    await onSuccess?.()
  }

  return {
    ...toRefs(state),
    get
  };
}