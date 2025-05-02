import type { GoogleClientDTO, GoogleClientPath } from "~/types/dto/auth/google.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

async function getGoogleClientService(
  request: RequestService<GoogleClientPath>
): Promise<ResponseService<GoogleClientDTO>> {
  const { $axios } = useNuxtApp()
  let endpoint = `/auth/google/user/${request.path?.googleAccessToken}`;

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
