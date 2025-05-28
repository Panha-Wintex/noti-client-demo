import type { CreateVerifyFileDTO } from "~/types/dto/contact/contact.dto";
import type { VerifyContactDTO } from "~/types/dto/upload/verify.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const verifyUploadFileService = async(
  request: PayloadOnlyRequest<CreateVerifyFileDTO>
): Promise<ResponseService<VerifyContactDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/upload/verify`

  try {
    const { data } = await $axios.post<ResponseService<VerifyContactDTO>>(endpoint, { ...request.payload });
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