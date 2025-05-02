import type { ContactDTO, ContactPath, CreateContactDTO } from "~/types/dto/contact/contact.dto";
import type { PathAndPayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const createContactService = async(
  request: PathAndPayloadOnlyRequest<ContactPath, CreateContactDTO>
): Promise<ResponseService<ContactDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/contact-group/${request.path?.group_uid}/contact`

  try {
    const { data } = await $axios.post<ContactDTO>(endpoint, { ...request.payload });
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