import type { DateTimeQuery, PaginatedQuery } from "../pagination.dto"

export interface CreateTemplateDTO {
  name: string,
  message: string,
  status: boolean
}

export interface TemplateDTO {
  uid: string,
  customer_uid: string,
  name: string,
  message: string,
  status: boolean
}

export interface UpdateTemplateQuery {
  status: boolean
}

export interface TemplateQuery extends PaginatedQuery, DateTimeQuery {
  status?: boolean
}