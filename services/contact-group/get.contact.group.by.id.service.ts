import type { ContactGroupDTO } from "~/types/dto/contact/contact.group.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getContactGroupByIdService = async(
  request: RequestService
): Promise<ResponseService<ContactGroupDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/contact-group/${request.path?.uid}`

  try {
    const { data } = await $axios.get<ResponseService<ContactGroupDTO>>(endpoint);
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