import type { PaymentMethodType } from "../payment/payment.dto";
import type { PlanCurrency } from "../plan/plan.dto";
import type { UserAddressDTO } from "../user/user.dto";

export interface PaymentMethod {
  name: string;
  type: PaymentMethodType;
}

export interface OrderDTO {
  uid: string;
  invoice_key: string;
  actual_price: string;
  created_at: string;
  payment_method: PaymentMethod;
  status: OrderStatus;
}

export type OrderStatus =
  | "APPROVED"
  | "PENDING"
  | "REJECTED"
  | "REFUNDED"
  | "CANCELLED";

export interface CompanyLogo {
  light: string;
  dark: string;
}

export interface OrderItem {
  uid: string;
  currency: PlanCurrency;
  price: string;
  credit: string;
  name: string;
  description: string;
  type: string;
  options: {
    per_unit_price: number;
    expired_in: number;
    expired_in_unit: string;
    maximum_sender: number;
  };
}

export interface OrderDetailDTO {
  uid: string;
  invoice_key: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: UserAddressDTO;
  customer_tax_number: string | null;
  company_logo: CompanyLogo;
  company_name: string;
  company_email: string;
  company_phone: string;
  company_address: UserAddressDTO;
  company_tax_number: string;
  list_items: OrderItem[];
  status: string;
  amount: string;
  discount: string;
  vat: string;
  actual_price: string;
  issue_at: string;
  payment_method: {
    uid: string;
    name: string;
    type: "BANK_TRANSFERS" | "CASHES";
    options: {
      key: string;
      logo: string;
      fullname: string;
      provider: string;
      provider_detail: string;
    };
    status: boolean;
  };
  due_date: string;
  slip_image: string;
}

export interface UpdateSlipDTO {
  slip_image?: string | null;
  payment_method_uid?: string;
}
