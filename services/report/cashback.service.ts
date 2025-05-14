import type { RequestService } from "~/types/http/service.http";

export const cashback = async (
  request: RequestService
): Promise<{
  status: string;
  message?: string;
}> => {
  const { $axios } = useNuxtApp();
  const endpoint = `/campaign/${request.path?.uid}/cashback`;

  try {
    await $axios.post(endpoint);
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
