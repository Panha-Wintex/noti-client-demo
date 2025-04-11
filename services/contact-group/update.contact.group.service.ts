import type { ContactGroupDTO, CreateContactGroupDTO } from "~/types/dto/contact/contact.group.dto";
import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { PathAndPayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const updateContactGroupService = async(
  request: PathAndPayloadOnlyRequest<DefaultRequestPath, CreateContactGroupDTO>
): Promise<ResponseService<ContactGroupDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/contact-group/${request.path?.uid}`

  try {
    const { data } = await $axios.patch<ContactGroupDTO>(endpoint, { ...request.payload });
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