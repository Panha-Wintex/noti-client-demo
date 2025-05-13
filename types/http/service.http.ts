import type { PaginatedQuery } from "../dto/pagination.dto";
import type { DefaultRequestPath } from "../dto/path.dto";

export interface RequestService<
  PathT = DefaultRequestPath,
  QueryT = PaginatedQuery,
  PayloadT = Object
> {
  payload?: PayloadT;
  query?: QueryT;
  path?: PathT;
}

export type PayloadOnlyRequest<PayloadT> = RequestService<
  undefined,
  undefined,
  PayloadT
>;

export type PathAndPayloadOnlyRequest<PathT, PayloadT> = RequestService<
  PathT,
  undefined,
  PayloadT
>;

export interface ResponseService<T> {
  status?: "success" | "error";
  message?: string;
  data?: T;
  isSuccess?: boolean;
}
