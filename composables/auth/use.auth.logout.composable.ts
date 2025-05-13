import { logoutService } from '~/services/auth/logout.service';
import type { Status } from '~/types/common/state.common';

interface State extends Status {}

export default function (){
  const { t } = useI18n()
  const localePath = useLocalePath();
  const state = reactive<State>({
    status: "pending",
  });

  const logout = async () => {
    const { status, message } = await logoutService()

      if (status === "success") {
        const $auth = useCookie("$auth");
        $auth.value = null
        navigateTo(localePath(`/`), {
          external: true,
        });
      } else if (status === "error") {
        ElNotification({
          title: t("something_wrong"),
          message: message,
          type: "error",
        });
      }
      state.status = "completed";
  };

  return {
    ...toRefs(state),
    logout
  };
}
