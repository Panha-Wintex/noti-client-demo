import type { CountryDetailDTO } from "./country/country.dto";
import type { DateTimeQuery, PaginatedQuery } from "./pagination.dto";

export interface OTPProjectDTO {
  uid: string
  project_id: string
  name: string
  is_enabled: boolean
  created_at: string
}

export interface OTPProjectDetailDTO {
  uid: string;
  project_id: string;
  name: string;
  sender_id: string;
  description: string;
  otp_digit: number;
  expiration_period: number;
  ref_code_digit: number;
  default_template_enabled: boolean;
  message: string;
  ip_whitelist: string[];
  is_enabled: boolean;
  country_code_uid: string
  country_code: CountryDetailDTO
}

export interface CreateOTPProjectDTO {
  name: string;
  description: string;
  sender_id: string;
  otp_digit: number | string;
  expiration_period: number | string;
  ref_code_digit: number | string;
  ip_whitelist: string[];
  default_template_enabled: boolean;
  message: string;
  country_code_uid: string
}

export interface OTPProjectDTOQuery extends PaginatedQuery, DateTimeQuery {}

export interface UpdateOTPProjectQuery {
  status: boolean
}