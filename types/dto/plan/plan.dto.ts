export interface PlanOptionsDTO {
  api_access?: boolean;
  maximum_sender: number;
  send_spam_message?: number | string | null;
  per_unit_price: number;
  sms_max: number;
  create_sub_account?: boolean;
  expired_in: number,
  expired_in_unit: string,
  maximum_contact?: string,
  maximum_contact_group?: string,
  create_sending_server?: string
}

export interface PlanCurrency {
  uid: string
  format: string
  code: string
  name: string
}

export interface PlanDTO {
  uid: string;
  currency: PlanCurrency,
  currency_uid: string;
  current_price: number;
  name: string;
  description: string;
  is_popular?: boolean;
  options: PlanOptionsDTO;
}