import axios from "axios";
import { queryParams } from "~/helpers/endpoint";

interface IGeneratePublicTokenServiceResponse {
  status: string;
  message?: string;
  data?: { token: string };
}

async function generatePublicTokenService(): Promise<IGeneratePublicTokenServiceResponse> {
  let endpoint = queryParams("/developer/token");

  try {
    const { data } = await axios.post(endpoint);

    return {
      status: "success",
      data: { token: data.data },
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}

// export default generatePublicTokenService;

// import type { PaginatedResult } from "~/types/dto/pagination.dto";
// import type { generateToken } from "~/types/dto/uncategorized";
// import type { ResponseService } from "~/types/http/service.http";

// export const getOTPReportService = async (): Promise<
//   ResponseService<PaginatedResult<OTPReport>>
// > => {
//   const { $axios } = useNuxtApp();
//   const endpoint = "/report/otp";

//   try {
//     const { data } = await $axios.get<PaginatedResult<OTPReport>>(endpoint);
//     return {
//       status: "success",
//       data: { token: data.data },
//     };
//   } catch (e: any) {
//     return {
//       status: "error",
//       message: e.response.data.message,
//     };
//   }
// };
