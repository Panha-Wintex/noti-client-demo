export interface IExportContactGroupIDServiceRequest {
  uid: string;
}

interface IExportContactGroupIDServiceResponse {
  status: string;
  message?: string;
  data?: { url: string };
}

async function exportContactGroupIDService(
  request: IExportContactGroupIDServiceRequest
): Promise<IExportContactGroupIDServiceResponse> {
  const { $axios } = useNuxtApp();
  const endpoint = `/export/contact-groups/${request.uid}`;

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

export default exportContactGroupIDService;
