export interface VerifyContactDTO {
  message_spam: number;
  phone_blacklisted: number;
  phone_duplicated: number;
  phone_invalid: number;
  total: number;
  valid: number;
}
