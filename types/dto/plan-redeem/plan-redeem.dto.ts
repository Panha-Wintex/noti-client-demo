import type { PlanDTO } from "../plan/plan.dto";

export interface CurrentPlanRedeemDTO {
  uid: string;
  status: string;
  plan: PlanDTO
  invoice_uid: string;
  created_at: string;
  updated_at: string;
  plan_name: string;
  credit_max: number;
  credit_current: number;
  credit_percent: number;
}

export interface CreatePlanRedeemPurchaseDTO {
  plan_uid: string
}

export interface CreatePlanRedeemPurchaseResponseDTO {
  invoice_uid: string
}