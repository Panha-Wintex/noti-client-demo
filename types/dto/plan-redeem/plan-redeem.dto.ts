export interface CurrentPlanRedeemDTO {
  uid: string;
  status: string;
  invoice_uid: string;
  created_at: string;
  updated_at: string;
  plan_name: string;
  credit_max: number;
  credit_current: number;
  credit_percent: number;
}