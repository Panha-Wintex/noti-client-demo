import type { CardReport } from "~/types/dto/report";
import type { ResponseService } from "~/types/http/service.http";

export const getQuickCardService = async (): Promise<
  ResponseService<CardReport>
> => {
  const { $axios } = useNuxtApp();
  const endpoint = "/report/quick-send/card";

  try {
    const { data } = await $axios.get<CardReport>(endpoint);
    return {
      status: "success",
      data: data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
};
