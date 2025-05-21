import type { RequestService } from "~/types/http/service.http";

export const updateStatus = async (
  request: RequestService
): Promise<{
  status: string;
  message?: string;
}> => {
  const { $axios } = useNuxtApp();
  const endpoint = `/sub-account/${request.path?.uid}/status`;

  try {
    await $axios.patch(endpoint, null, { params: request.payload });
    return {
      status: "success",
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
};
