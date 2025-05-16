import { PaymentData, PaymentEnum } from "~/utils/enum/payment-enum";
import CashTag from "~/components/icons/order/CashTag.vue";
import CreditCardTag from "~/components/icons/order/CreditCardTag.vue";
import KasikornBankTag from "~/components/icons/order/KasikornBankTag.vue";
import PaypalTag from "~/components/icons/order/PaypalTag.vue";
import type { PaymentMethodType } from "~/types/dto/payment/payment.dto";

export function getPaymentInfo(payment: PaymentEnum) {
  return PaymentData[payment] || null;
}

export const paymentMethodIcons: Record<PaymentMethodType, Component> = {
  'CARD': CreditCardTag,
  'CASH': CashTag,
  'PAYPAL': PaypalTag,
  'PROMPTPAY': KasikornBankTag
};

export const getPaymentIcon = (type: PaymentMethodType): Component => {
  return paymentMethodIcons[type]
}