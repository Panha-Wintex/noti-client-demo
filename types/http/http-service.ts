import type { PaginatedQuery } from "../dto/pagination.dto";

export interface IRequestService<
  PayloadT = undefined,
  QueryT = PaginatedQuery
> {
  payload?: PayloadT
  query?: QueryT
}

export interface IResponseService<T> {
  status?: string;
  message?: string;
  data?: T
}
