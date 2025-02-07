import { useConfigStore } from "@/stores/config";
import { queryParams } from "~/helpers/endpoint";

interface IRegisterServiceRequest {
  payload: { 
    clientId: string 
  };
}

interface IRegisterServiceResponse {
  message: string,
  access_token: string | null,
  isSuccess: boolean
}

async function googleSignInService(
  request: IRegisterServiceRequest
) {
  const { $axios } = useNuxtApp()
  const { config } = useConfigStore();

  let endpoint = queryParams("/auth/google/login");

  try {
    const { data } = await $axios.post<IRegisterServiceResponse>("/auth/google/login", {
      client_id: request.payload.clientId,
      brand_key: config.brand_key,
    });
    return {
      status: "success",
      data: { accessToken: data.access_token },
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}

export default googleSignInService;
