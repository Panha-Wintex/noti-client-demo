import googleSignInService from "~/services/auth/google.signin.service";

export default function () {
  
  const state = reactive({
    status: "pending" as "pending" | "loading" | "completed",

    form: {
      clientId: "" as string,
    },
  });

  const signIn = async () => {
    state.status = "loading";

    const { data, status } = await googleSignInService({
      payload: {
        ...state.form,
      },
    });

    if (status === "success") {
      const accessToken = useCookie("$auth");
      accessToken.value = data?.accessToken;
      await navigateTo(`/home`, {
        external: true,
      });
    } else if (status === "success" && !data?.accessToken) {
      await navigateTo(`/signup/callback/?client_uid=${state.form.clientId}`, {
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
