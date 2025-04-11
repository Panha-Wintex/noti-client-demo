import type { ContactDTO, ContactPath, ContactQuery } from "~/types/dto/contact/contact.dto";
import type { RequestService, ResponseService } from "~/types/http/service.http";

export const updateContactStatusService = async(
  request: RequestService<ContactPath, ContactQuery>
): Promise<ResponseService<ContactDTO>> => {
  const { $axios } = useNuxtApp()
  const endpoint = `/contact-group/${request.path?.group_uid}/contact/${request.path?.uid}/status`
                                                                                                                                                              
  try {
    const { data } = await $axios.patch<ContactDTO>(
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