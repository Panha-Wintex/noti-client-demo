import type { ContactPath, CreateContactDTO } from "~/types/dto/contact/contact.dto";
import type { PathAndPayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const updateContactService = async(
  request: PathAndPayloadOnlyRequest<ContactPath, CreateContactDTO>
): Promise<ResponseService<CreateContactDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/contact-group/${request.path?.group_uid}/contact/${request.path?.uid}`

  try {
    const { data } = await $axios.patch<CreateContactDTO>(endpoint, { ...request.payload });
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