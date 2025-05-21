import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { QuickReport, QuickQuery } from "~/types/dto/report";
import type {
  RequestService,
  ResponseService,
} from "~/types/http/service.http";

export const getQuickReportService = async (
  request: RequestService<undefined, QuickQuery>
): Promise<ResponseService<PaginatedResult<QuickReport>>> => {
  const { $axios } = useNuxtApp();
  const endpoint = "/report/quick-send";

  try {
    const { data } = await $axios.get<PaginatedResult<QuickReport>>(endpoint, {
      params: request?.query,
    });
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
