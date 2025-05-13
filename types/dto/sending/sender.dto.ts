import type { DateTimeQuery, PaginatedQuery } from "../pagination.dto";

export type SenderCategory = 'MKT' | 'OTP'

export interface CreateSenderDTO {
  sender_id: string;
  company_name: string;
  category: SenderCategory;
  url_link_text?: string | null;
  document?: string | null;
  text_snippet: string | null;
}

export interface SenderQuery extends PaginatedQuery, DateTimeQuery {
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
  document_path?: string | null;
}