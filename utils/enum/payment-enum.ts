import CashTag from "~/components/icons/order/CashTag.vue";
import CreditCardTag from "~/components/icons/order/CreditCardTag.vue";
import KasikornBankTag from "~/components/icons/order/KasikornBankTag.vue";
import PaypalTag from "~/components/icons/order/PaypalTag.vue";

export enum PaymentEnum {
  "CARD" = "CARD",
  "CASH" = "CASH",
  "PAYPAL" = "PAYPAL",
  "PROMPTPAY" = "PROMPTPAY",
}

export const PaymentData = {
  [PaymentEnum["CARD"]]: {
    icon: CreditCardTag,
  },
  [PaymentEnum["PAYPAL"]]: {
    icon: PaypalTag,
  },
  [PaymentEnum["CASH"]]: {
    icon: CashTag,
  },
  [PaymentEnum["PROMPTPAY"]]: {
    icon: KasikornBankTag,
  },
};
