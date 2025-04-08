
import type { UserAddressDTO } from "~/types/dto/user/user.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const updateUserAddressService = async(
  request: PayloadOnlyRequest<UserAddressDTO>
): Promise<ResponseService<UserAddressDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/user/address`

  try {
    const { data } = await $axios.patch<ResponseService<UserAddressDTO>>(endpoint, { ...request.payload });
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