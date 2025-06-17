import type { DateTimeQuery, PaginatedQuery } from "../pagination.dto";
import type { CountryDetailDTO, CountryDTO } from "~/types/dto/country/country.dto";

export interface SubacountQeury extends PaginatedQuery, DateTimeQuery {
  limit?: number;
  page?: number;
  q?: string;
  action?: "ADD" | "REMOVE";
}

export interface IGetSubAccount {
  uid: number;
  parent_uid: number;
  sub_account_uid: number;
  sub_account: {
    uid: number;
    fullname: string;
    phone: string;
    email: string;
    credit: number;
    country_code: CountryDTO;
  };
  group_name: string;
  status: boolean;
  created_at: Date;
}

export interface ICreateSubaccount {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  phone: string;
  type: "PEOPLE";
  group_name: string;
  country_code_uid: string;
}

export interface changeStatus {
  status: boolean;
}

export interface IAddCredit {
  credit: number | string;
  description: string;
}

export interface IGetCreditLog {
  uid: number;
  uid: string;
  customer: {
    uid: number;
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
    fullname: string;
    description: string;
  };
  created_at: Date;
  name?: string;
}
