import type {
  CreatePlanRedeemPurchaseDTO,
  CreatePlanRedeemPurchaseResponseDTO,
} from "~/types/dto/plan-redeem/plan-redeem.dto";
import type {
  PayloadOnlyRequest,
  ResponseService,
} from "~/types/http/service.http";

export const createCurrentPlanRedeemPurchase = async (
  request: PayloadOnlyRequest<CreatePlanRedeemPurchaseDTO>
): Promise<ResponseService<CreatePlanRedeemPurchaseResponseDTO>> => {
  const { $axios } = useNuxtApp();
  const endpoint = `/plan-redeem/purchase`;

  try {
    const { data } = await $axios.post<
      ResponseService<CreatePlanRedeemPurchaseResponseDTO>
    >(endpoint, { ...request.payload });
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
};
