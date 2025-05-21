import type { PaginatedQuery } from "../pagination.dto";

export interface CountryDTO {
  uid: string;
  name: string;
  alpha2: string;
  dialing_code: string;
  created_at: string;
}

export interface CountryDetailPath {
  uid: string;
}

export interface CountryDetailDTO {
  uid: string;
  name: string;
  alpha2: string;
  alpha3: string;
  numeric_code: string;
  dialing_code: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface CountryQuery extends PaginatedQuery {
  brand_key: string
}