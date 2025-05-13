import type { RequestService } from "~/types/http/service.http";

export const updateCredit = async (
  request: RequestService
): Promise<{
  status: string;
  message?: string;
}> => {
  const { $axios } = useNuxtApp();
  const endpoint = `/sub-account/credit/${request.path?.uid}`;

  try {
    await $axios.post(endpoint, { ...request.payload });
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
