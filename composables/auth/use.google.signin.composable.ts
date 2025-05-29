import googleSignInService from "~/services/auth/google.signin.service";
import type { Status } from "~/types/common/state.common";
import { useSecureAuthCookie } from "~/helpers/cookies";

interface State extends Status {
  store_token: string;
  brand_key: string;
}

export default function () {
  const state = reactive<State>({
    status: "pending",
    store_token: "" as string,
    brand_key: "" as string,
  });

  const signIn = async () => {
    state.status = "loading";
    const localePath = useLocalePath();

    const { data, status } = await googleSignInService({
      payload: {
        store_token: state.store_token,
        brand_key: state.brand_key,
      },
    });

    state.status = "completed";

    if (status !== "success") {
      await navigateTo(localePath(`/`), {
        external: true,
      });
      return;
    }

    const accessToken = useSecureAuthCookie();
    accessToken.value = data?.access_token || null;
    await navigateTo(localePath(`/home/dashboard`), {
      external: true,
    });

    state.status = "completed";
  };

  return {
    ...toRefs(state),
    signIn,
  };
}
