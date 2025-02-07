import getGoogleClientService from "~/services/auth/get.google.client.service";

export default function (client: string) {
  const state = reactive({
    item: {
      email: "",
      name: "",
    },
  });

  const getGoogleClient = async () => {
    const { data, status } = await getGoogleClientService({
      payload: {
        client,
      },
    });
    if (status === "success" && data) state.item = data;
    else if (status === "error") await navigateTo(`/`, { external: true });
  };
  return {
    ...toRefs(state),
    getGoogleClient,
  };
}
