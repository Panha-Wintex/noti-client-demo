import type { CreateOTPProjectDTO } from "~/types/dto/otp.project.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const createOTPProjectService = async(
  request: PayloadOnlyRequest<CreateOTPProjectDTO>
): Promise<ResponseService<any>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/otp-project`

  try {
    const { data } = await $axios.post(endpoint, { ...request.payload });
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