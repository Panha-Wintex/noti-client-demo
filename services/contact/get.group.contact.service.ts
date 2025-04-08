import type { ContactGroupDTO, ContactGroupQuery } from "~/types/dto/contact/contact.group.dto";
import type { DateTimeQuery, PaginatedQuery, PaginatedResult } from "~/types/dto/pagination.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const getContactGroupService = async(
  request?: RequestService<unknown, ContactGroupQuery>
): Promise<ResponseService<PaginatedResult<ContactGroupDTO>>> => {
  const { $axios } = useNuxtApp()
  const endpoint = '/contact-group'

  try {
    const { data } = await $axios.get<PaginatedResult<ContactGroupDTO>>(endpoint, { params: request?.query })
    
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