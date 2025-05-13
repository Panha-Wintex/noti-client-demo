import type { DateTimeQuery } from "./pagination.dto";

export interface CreditReportDTO {
  balance_credit: number;
  credit_used: number;
  credit_sending: number;
  credit_cashback: number;
}

export interface CreditReportQuery extends DateTimeQuery {}