export interface IExportCampignIDServiceRequest {
  uid: string;
}

interface IExportCampignIDServiceResponse {
  status: string;
  message?: string;
  data?: { url: string };
}

async function exportCampignIDService(
  request: IExportCampignIDServiceRequest
): Promise<IExportCampignIDServiceResponse> {
  const { $axios } = useNuxtApp();
  const endpoint = `/export/campaigns/${request.uid}`;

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

export default exportCampignIDService;
