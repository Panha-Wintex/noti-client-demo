import type { UploadDTO, Upload } from "~/types/dto/upload/upload";
import type {
  PayloadOnlyRequest,
  ResponseService,
} from "~/types/http/service.http";

export const uploadFileService = async (
  request: PayloadOnlyRequest<Upload>
): Promise<ResponseService<UploadDTO[]>> => {
  const { $axios } = useNuxtApp();
  const endpoint = `/upload`;

  var formData = new FormData();
  formData.append("type", request.payload?.type || "");
  request.payload?.file.forEach((file: File) => {
    formData.append(`file`, file);
  });

  try {
    const { data } = await $axios.post<ResponseService<UploadDTO[]>>(
      endpoint,
      formData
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
