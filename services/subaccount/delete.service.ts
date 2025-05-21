import type { RequestService } from "~/types/http/service.http";

export const deleteSubAccount = async (
  request: RequestService
): Promise<{
  status: string;
  message?: string;
}> => {
  const { $axios } = useNuxtApp();
  const endpoint = `/sub-account/${request.path?.uid}`;

  try {
    await $axios.delete(endpoint);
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
