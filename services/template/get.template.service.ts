import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { TemplateDTO, TemplateQuery } from "~/types/dto/template/template.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getTemplateService = async(
  request: RequestService<DefaultRequestPath, TemplateQuery>
): Promise<ResponseService<PaginatedResult<TemplateDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/template'

  try {
    const { data } = await $axios.get<PaginatedResult<TemplateDTO>>(endpoint, { params: request?.query });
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
}