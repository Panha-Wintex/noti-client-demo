import type { generateToken } from "~/types/dto/uncategorized";
import type { ResponseService } from "~/types/http/service.http";

export const generateTokenService = async (): Promise<
  ResponseService<generateToken>
> => {
  const { $axios } = useNuxtApp();
  const endpoint = "/developer/token";

  try {
    const { data } = await $axios.post(endpoint);
    return {
      status: "success",
      data: { token: data.data },
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
};
