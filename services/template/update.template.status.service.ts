import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { TemplateDTO, UpdateTemplateQuery } from "~/types/dto/template/template.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const updateTemplateStatusService = async(
  request: RequestService<DefaultRequestPath, UpdateTemplateQuery>
): Promise<ResponseService<TemplateDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/template/${request.path?.uid}/status`
                                                                                                                                                              
  try {
    const { data } = await $axios.patch<TemplateDTO>(
      endpoint, 
      null, 
      { params: request.query }
    );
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