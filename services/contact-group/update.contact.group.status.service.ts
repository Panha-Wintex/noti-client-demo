import type { ContactGroupDTO, ContactGroupQuery } from "~/types/dto/contact/contact.group.dto";
import type { DefaultRequestPath } from "~/types/dto/path.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const updateContactGroupStatusService = async(
  request: RequestService<DefaultRequestPath, ContactGroupQuery>
): Promise<ResponseService<ContactGroupDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/contact-group/${request.path?.uid}/status`
                                                                                                                                                              
  try {
    const { data } = await $axios.patch<ContactGroupDTO>(
      endpoint, 
      null, 
      { params: request.query }
    );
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