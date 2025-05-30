import type { CountryDTO } from "../country/country.dto";
import type { DateTimeQuery, PaginatedQuery } from "../pagination.dto";

export interface ContactGroupDTO {
  uid: string;
  name: string;
  country_code_uid: string;
  country_code: CountryDTO,
  contact_amount: number;
  is_enabled: boolean;
  created_at: string;
}

export interface ContactGroupQuery extends DateTimeQuery, PaginatedQuery {
  isEnable?: boolean
  status: boolean
}

export interface CreateContactGroupDTO {
  name: string,
  country_code_uid: string,
  is_enabled: boolean
}

