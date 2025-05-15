import type { DateTimeQuery, PaginatedQuery } from "../pagination.dto";

export interface OTPQuery extends PaginatedQuery, DateTimeQuery {
  status?: Array<
    "PENDING" | "ACTIVE" | "BLOCK" | "PAYMENT_REQUIRED" | "EXPIRED"
  >;
  category?: Array<"OTP" | "MKT">;
  limit?: number;
  page?: number;
  q?: string;
}

export interface OTPReportDTO {
  from: string;
  to: string;
  otp: string;
  ref_code: string;
  status_otp: string;
  otp_valid_time: Date;
  created_at: Date;
  country_code: {
    dialog_code: string;
  };
}

export interface QuickQuery extends PaginatedQuery, DateTimeQuery {
  status?: Array<
    "PENDING" | "ACTIVE" | "BLOCK" | "PAYMENT_REQUIRED" | "EXPIRED"
  >;
  category?: Array<"OTP" | "MKT">;
  limit?: number;
  page?: number;
  q?: string;
}

export type StatusDR =
  | "WAITING_DR"
  | "DELIVERED"
  | "FAIL"
  | "BLOCK"
  | "EXPIRED"
  | "INVALIDMSN"
  | "PROCESS"
  | "DR_SUCCESS";
export type QuickStatus =
  | "SEND_SUCCESS"
  | "SEND_FAIL"
  | "DR_SUCCESS"
  | "DR_FAIL";
export interface QuickReport {
  from: string;
  to: string;
  message: string;
  cost: number;
  status: QuickStatus | null;
  status_dr: StatusDR | null;
  created_at: Date;
}

export interface CardReport {
  total_contact: number;
  total_success: number;
  total_fail: number;
  total_pending: number;
}

export interface IGetOverview {
  uid: string;
  campaign_name: string;
  status:
    | "NEW"
    | "DELIVERED"
    | "PROCESSING"
    | "FAILED"
    | "PAUSED"
    | "QUEUED"
    | "SENDING"
    | "CANCELLED"
    | "SCHEDULED";
  upload_type: "NORMAL" | "FILE";
  cashback_at: Date | null;
  percent_success: number;
  cache: {
    contact_count: number;
    delivered_count: number;
    failed_delivered_count: number;
    not_delivered_count: number;
    dr_delivered_count: number;
    dr_blocklist_count: number;
    dr_expired_count: number;
    dr_fail_count: number;
    dr_invalid_msn_count: number;
  };
  delivery_at: string;
  email: string;
}

export interface IGetContactInfo {
  from: string;
  to: string;
  cost: number;
  status: null | "SEND_SUCCESS" | "SEND_FAIL" | "DR_SUCCESS" | "DR_FAIL";
  status_dr: string | null;
  created_at: Date;
}
