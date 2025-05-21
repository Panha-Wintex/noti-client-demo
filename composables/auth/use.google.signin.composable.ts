import googleSignInService from "~/services/auth/google.signin.service";
import type { Status } from "~/types/common/state.common";

interface State extends Status {
  clientId: string;
  brand_key: string;
}

export default function () {
  
  const state = reactive<State>({
    status: "pending",

    clientId: "" as string,

    brand_key: "" as string
  });

  const signIn = async () => {
    state.status = "loading";
    const localePath = useLocalePath();

    const { data, status } = await googleSignInService({
      payload: {
        client_id: state.clientId,
        brand_key: state.brand_key
      },
    });

    state.status = "completed";

    if (status !== "success") {
      await navigateTo(localePath(`/`), {
        external: true,
      });
      return;
    }

    if (!data?.access_token) {
      await navigateTo(localePath(`/signup/callback/?client_uid=${state.clientId}`), {
        external: true,
      });
      return;
    }

    const accessToken = useCookie("$auth");
    accessToken.value = data.access_token;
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
