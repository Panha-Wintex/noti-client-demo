import { queryParams } from "~/helpers/endpoint";

interface IGoogleClientServiceRequest {
  payload: {
    client: string;
  };
}

interface ISignUpServiceResponse {
  status: string;
  data?: {
    email: string;
    name: string;
  };
  message?: string;
}

async function getGoogleClientService(
  request: IGoogleClientServiceRequest
): Promise<ISignUpServiceResponse> {
  const { $axios } = useNuxtApp()
  let endpoint = queryParams(`/auth/google/user/${request.payload.client}`);

  try {
    const { data } = await $axios.get(endpoint);
    return {
      status: "success",
      data: { ...data },
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}

export default getGoogleClientService;
