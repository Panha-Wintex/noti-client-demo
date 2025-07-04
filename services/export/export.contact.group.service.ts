interface IExportContactGroupServiceResponse {
  status: string;
  message?: string;
  data?: { url: string };
}

async function exportContactGroupService(): Promise<IExportContactGroupServiceResponse> {
  const { $axios } = useNuxtApp();
  const endpoint = "/export/contact-groups";

  try {
    const { data } = await $axios.get<{ signedUrl: string }>(endpoint);

    return {
      status: "success",
      data: { url: data.signedUrl },
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}

export default exportContactGroupService;
