import type { ContactDTO, ContactPath } from "~/types/dto/contact/contact.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const deleteContactByIdService = async(
  request: RequestService<ContactPath>
): Promise<ResponseService<ContactDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/contact-group/${request.path?.group_uid}/contact/${request.path?.uid}`

  try {
    const { data } = await $axios.delete<ResponseService<ContactDTO>>(endpoint);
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