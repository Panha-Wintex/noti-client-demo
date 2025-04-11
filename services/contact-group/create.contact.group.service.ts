import type { ContactGroupDTO, CreateContactGroupDTO } from "~/types/dto/contact/contact.group.dto";
import type { PayloadOnlyRequest, ResponseService } from "~/types/http/service.http";

export const createContactGroupService = async(
  request: PayloadOnlyRequest<CreateContactGroupDTO>
): Promise<ResponseService<ContactGroupDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/contact-group'

  try {
    const { data } = await $axios.post<ResponseService<ContactGroupDTO>>(endpoint, { ...request.payload });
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