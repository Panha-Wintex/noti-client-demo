import type { CreateTemplateDTO, TemplateDTO } from "~/types/dto/template/template.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const createTemplateService = async(
  request: PayloadOnlyRequest<CreateTemplateDTO>
): Promise<ResponseService<TemplateDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/template'

  try {
    const { data } = await $axios.post<TemplateDTO>(endpoint, { ...request.payload });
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