import type { PaginatedQuery } from "../pagination.dto";

export type SenderCategory = 'MKT' | 'OTP'

export interface CreateSenderDTO {
  sender_id: string;
  company_name: string;
  category: SenderCategory;
  url_link_text?: string | null;
  document?: string | null;
  text_snippet: string | null;
}

export interface SenderQuery extends PaginatedQuery {
  from?: string;
  to?: string;
  range?: '1H' | '6H' | '12H' | '1D' | '1W' | '1M' | '1Y';
  status?: Array<'PENDING' | 'ACTIVE' | 'BLOCK' | 'PAYMENT_REQUIRED' | 'EXPIRED'>;
  category?: Array<'OTP' | 'MKT'>;
}


export interface SenderDTO {
  uid: string;
  sender_id: string;
  status: string;
  document: string | null;
  url_link_text: string | null;
  text_snippet: string | null;
  category: string;
  company_name: string;
}