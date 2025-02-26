import { PaymentData, PaymentEnum } from "~/utils/enum/payment-enum";

export function getPaymentInfo(payment: PaymentEnum) {
  return PaymentData[payment] || null;
}