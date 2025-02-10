import type { IGoogleRegisterRequest, IGoogleRegisterResponse } from "~/types/dto/auth/GoogleDto";
import type { IRequestService, IResponseService } from "~/types/http/HttpService";

async function googleRegisterService(
  request: IRequestService<IGoogleRegisterRequest>
): Promise<IResponseService<IGoogleRegisterResponse>> {
  const {$axios} = useNuxtApp()
  const endpoint = "/register/google";

  try {
    const { data } = await $axios.post<IGoogleRegisterResponse>(endpoint, {...request.payload});
    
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
