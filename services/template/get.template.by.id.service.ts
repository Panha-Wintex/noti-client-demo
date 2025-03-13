import type { TemplateDTO } from "~/types/dto/template/template.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getTemplateByIdService = async(
  request: RequestService
): Promise<ResponseService<TemplateDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/template/${request.path?.uid}`

  try {
    const { data } = await $axios.get<ResponseService<TemplateDTO>>(endpoint);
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
}