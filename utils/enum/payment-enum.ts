import CashTag from "~/components/icons/order/CashTag.vue";
import CreditCardTag from "~/components/icons/order/CreditCardTag.vue";
import KasikornBankTag from "~/components/icons/order/KasikornBankTag.vue";
import PaypalTag from "~/components/icons/order/PaypalTag.vue";
import TrueMoneyTag from "~/components/icons/order/TrueMoneyTag.vue";

export enum PaymentEnum {
  "Credit Card" = "Credit Card",
  "Paypal" = "Paypal",
  "Cash" = "Cash",
  "True Money" = "True Money",
  "Kasikorn Bank" = "Kasikorn Bank"
}

export const PaymentData = {
  [PaymentEnum["Credit Card"]]: {
    icon: CreditCardTag,
  },
  [PaymentEnum["Paypal"]]: {
    icon: PaypalTag,
  },
  [PaymentEnum["Cash"]]: {
    icon: CashTag,
  },
  [PaymentEnum["True Money"]]: {
    icon: TrueMoneyTag,
  },
  [PaymentEnum["Kasikorn Bank"]]: {
    icon: KasikornBankTag,
  },
};
