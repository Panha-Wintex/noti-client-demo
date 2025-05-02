import type { CreateGoogleRegisterDTO, GoogleRegisterDTO } from "~/types/dto/auth/google.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

async function googleRegisterService(
  request: PayloadOnlyRequest<CreateGoogleRegisterDTO>
): Promise<ResponseService<GoogleRegisterDTO>> {
  const {$axios} = useNuxtApp()
  const endpoint = "/register/google";

  try {
    const { data } = await $axios.post<GoogleRegisterDTO>(endpoint, {...request.payload});
    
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

export default googleRegisterService;
