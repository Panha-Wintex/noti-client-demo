import type { IDevelopConfig } from "~/types/dto/uncategorized";
import type { ResponseService } from "~/types/http/service.http";

export const getTokenService = async (): Promise<
  ResponseService<IDevelopConfig>
> => {
  const { $axios } = useNuxtApp();
  const endpoint = "/developer/config";

  try {
    const { data } = await $axios.get<ResponseService<IDevelopConfig>>(
      endpoint
    );
    return {
      status: "success",
      data: data.data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
};
