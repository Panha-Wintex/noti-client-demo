import type { ContactDTO, ContactPath, ContactQuery } from "~/types/dto/contact/contact.dto";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getContactService = async(
  request?: RequestService<ContactPath, ContactQuery>
): Promise<ResponseService<PaginatedResult<ContactDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/contact-group/${request?.path?.group_uid}/contact`

  try {
    const { data } = await $axios.get<PaginatedResult<ContactDTO>>(endpoint, { params: request?.query })
    
    return {
      status: "success",
      data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}