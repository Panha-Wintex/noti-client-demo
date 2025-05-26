import type { CreateUploadDTO, UploadDTO } from "~/types/dto/upload/upload";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const customUploadService = async(
  request: PayloadOnlyRequest<CreateUploadDTO>
): Promise<ResponseService<ResponseService<UploadDTO[]>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/upload`

  try {
    const { data } = await $axios.post<ResponseService<UploadDTO[]>>(endpoint, request.payload);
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