import type {
  CreateGoogleSignIn,
  GoogleSignInDTO,
} from "~/types/dto/auth/google.dto";
import type {
  PayloadOnlyRequest,
  ResponseService,
} from "~/types/http/service.http";

async function googleSignInService(
  request: PayloadOnlyRequest<CreateGoogleSignIn>
): Promise<ResponseService<GoogleSignInDTO>> {
  const { $axios } = useNuxtApp();

  try {
    const { data } = await $axios.post<GoogleSignInDTO>("/auth/login/google", {
      ...request.payload,
    });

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
