import googleSignInService from "~/services/auth/google.signin.service";
import type { IStatus } from "~/types/common/state.common";

interface State extends IStatus {
  clientId: string;
  brand_key: string;
}

export default function () {
  
  const state = reactive<State>({
    status: "pending" as "pending" | "loading" | "completed",

    clientId: "" as string,

    brand_key: "" as string
  });

  const signIn = async () => {
    state.status = "loading";

    const { data, status } = await googleSignInService({
      payload: {
        client_id: state.clientId,
        brand_key: state.brand_key
      },
    });

    if (status === "success") {
      const accessToken = useCookie("$auth");
      accessToken.value = data?.access_token;
      await navigateTo(`/home`, {
        external: true,
      });
    } else if (status === "success" && !data?.access_token) {
      await navigateTo(`/signup/callback/?client_uid=${state.clientId}`, {
        external: true,
      });
    }
    else {
      await navigateTo(`/`, {
        external: true,
      });
    }
    state.status = "completed";
  };

  return {
    ...toRefs(state),
    signIn,
  };
}
