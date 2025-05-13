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
    dialog_code: string
  }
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

export type StatusDR = "WAITING_DR"  | "DELIVERED" | "FAIL" | "BLOCK" | "EXPIRED" | "INVALIDMSN" | "PROCESS" | "DR_SUCCESS";
export type QuickStatus = "SEND_SUCCESS" | "SEND_FAIL" | "DR_SUCCESS" | "DR_FAIL";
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
