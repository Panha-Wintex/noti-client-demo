import axios from "axios";
import type { IGoogleSignUpFields } from "~/types/auth/google.dto";

interface IRegisterServiceRequest {
  payload: IGoogleSignUpFields;
}

interface IRegisterServiceResponse {
  status: string;
  message?: string;
  //data?: { accessToken: string };
  data: any
}

async function googleRegisterService(
  request: IRegisterServiceRequest
): Promise<IRegisterServiceResponse> {
  const {$axios} = useNuxtApp()
  let endpoint = "/register/google";

  try {

    const { status, data } = await $axios.post(endpoint, {...request.payload});
    console.log(status, data);
    return {
      status: "success",
      data: data,
    };
  } catch (e: any) {
    return {
      data: null,
      status: "error",
      message: e.response.data.message,
    };
  }
}

export default googleRegisterService;
