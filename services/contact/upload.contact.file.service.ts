import type { ContactDTO, ContactPath, UploadContactDTO } from "~/types/dto/contact/contact.dto";
import type { PathAndPayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const uploadContactFileService = async(
  request: PathAndPayloadOnlyRequest<ContactPath, UploadContactDTO>
): Promise<ResponseService<ContactDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/contact-group/${request.path?.group_uid}/contact/upload/confirm`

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