import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { CreateTemplateDTO, TemplateDTO } from "~/types/dto/template/template.dto";
import type { PathAndPayloadOnlyRequest, RequestService, ResponseService } from "~/types/http/service.http";

export const updateTemplateService = async(
  request: PathAndPayloadOnlyRequest<DefaultRequestPath, CreateTemplateDTO>
): Promise<ResponseService<TemplateDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/template/${request.path?.uid}`

  try {
    const { data } = await $axios.patch<ResponseService<TemplateDTO>>(endpoint, { ...request.payload });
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