import { useConfigStore } from "@/stores/config";
import type { IRequestService, IResponseService } from "~/types/http/HttpService";

interface IGoogleSigninRequest {
  client_id: string;
  brand_key: string;
}

interface IGoogleSigninResponse {
  message: string,
  access_token: string | null,
  isSuccess: boolean
}

async function googleSignInService(
  request: IRequestService<IGoogleSigninRequest>
): Promise<IResponseService<IGoogleSigninResponse>> {
  const { $axios } = useNuxtApp()

  try {
    const { data } = await $axios.post<IGoogleSigninResponse>("/auth/google/login", {...request.payload});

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

export default googleSignInService;
