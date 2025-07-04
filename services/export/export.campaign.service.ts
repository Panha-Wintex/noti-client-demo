interface IExportCampignServiceResponse {
  status: string;
  message?: string;
  data?: { url: string };
}

async function exportCampignService(): Promise<IExportCampignServiceResponse> {
  const { $axios } = useNuxtApp();
  const endpoint = "/export/campaigns";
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

export default exportCampignService;
