export const CREDIT_LOG_TYPES = {
  TOPUP_AUTO: "Automatic Top-up",
  TOPUP_ADMIN: "Admin Top-up",
  CAMPAIGNS_DEL: "Campaign Deduction",
  CAMPAIGNS_CASHBACK: "Campaign Cashback",
  CAMPAIGNS_FAIL: "Campaign Failed",
  OTP_DEL: "OTP Deduction",
  OTP_FAIL: "OTP Failed",
  ADMIN_REMOVE: "Admin Removal",
  CREDIT_TRANSFER_DEPOSIT: "Credit Transfer (Deposit)",
  CREDIT_TRANSFER_WITHDRAW: "Credit Transfer (Withdraw)"
};

export type CreditLogType = keyof typeof CREDIT_LOG_TYPES;