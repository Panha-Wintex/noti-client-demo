import getGoogleClientService from "~/services/auth/get.google.client.service";

interface State {
  item: {
    email: string;
    name: string;
  };
  googleAccessToken: string;
}

export default function () {
  const state = reactive<State>({
    item: {
      email: "",
      name: "",
    },
    googleAccessToken: ""
  });
  const localePath = useLocalePath();
  const getGoogleClient = async () => {
    const { data, status } = await getGoogleClientService({ 
      path: { googleAccessToken: state.googleAccessToken } 
    });
    if (status === "success" && data) state.item = data;
    else if (status === "error") await navigateTo(localePath(`/`), { external: true });
  };
  return {
    ...toRefs(state),
    getGoogleClient,
  };
}
