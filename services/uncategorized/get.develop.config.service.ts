import axios from "axios";
import type { IDevelopConfig } from "@/types/config";
import { queryParams } from "~/helpers/endpoint";

interface IGetConfigServiceResponse {
  status: string;
  message?: string;
  data?: IDevelopConfig;
}

async function getConfigService(): Promise<IGetConfigServiceResponse> {
  let endpoint = queryParams("/developer/config");

  try {
    const { data } = await axios.get(endpoint);
    return {
      status: "success",
      data: data?.data,
    };
  } catch (e: any) {
    return {
      status: "error",
      message: e.response.data.message,
    };
  }
}

export default getConfigService;
