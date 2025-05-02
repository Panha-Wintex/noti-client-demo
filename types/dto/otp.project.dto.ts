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
}