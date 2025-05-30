import type { DateTimeQuery, PaginatedQuery } from "../pagination.dto";

// export type PaymentMethodType = 
// 'CASH' | 'PAYPAL' | 'STRIPE' | 'BRAINTREE' | 'AUTHORIZE_NET' | 'TWOCHECKOUT' | 'PAYSTACK' | 'PAYU' | 'SLYDEPAY' |
// 'PAYNOW' | 'COINPAYMENTS' | 'INSTAMOJO' | 'PAYUMONEY' | 'RAZORPAY' | 'SSLCOMMERZ' | 'AAMARPAY' | 'FLUTTERWAVE' |
// 'DIRECTPAYONLINE' | 'SMANAGER' | 'PAYGATEGLOBAL' | 'ORANGEMONEY' | 'CINETPAY' | 'AZAMPAY' | 'VODACOMMPESA' | 
// 'PAYHERELK' | 'PROMPTPAY' | 'CARD'

export type PaymentMethodType = 
  'BANK_TRANSFERS' 
  | 'CASHES' 
  | 'CHEQUES' 
  | 'CREDIT_CARDS' 
  | 'DEBIT_CARDS' 
  | 'MOBILE_PAYMENTS' 
  | 'BILL_PAYS' 
  | 'AUTOMATIC_PAYMENTS' 
  | 'ONLINE_PAYMENT' 
  | 'OFFLINE_PAYMENT'
  | 'ETC'

export interface PaymentMethodDTO {
  uid: string;
  name: string;
  type: string;
  options: any | null;
  status: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface PaymentMethodQuery extends PaginatedQuery, DateTimeQuery {
  type?: PaymentMethodType
}

export interface CreditLogDTO {
  uid: string;
  customer: {
    uid: string;
    fullname: string;
    email: string;
  };
  before: string;
  amount: string;
  after: string;
  type: string;
  description: string;
  reference: {
    time: number;
    after: number;
    amount: number;
    before: number;
    description: string;
  };
  created_at: string;
}