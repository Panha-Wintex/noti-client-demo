export interface PaginatedResult<T> {
  items: T[];
  total: number;
  totalPage: number;
  page: number;
  limit: number;
}

export interface PaginatedQuery {
  limit?: number;
  page?: number;
  q?: string;
  order?: string;
  sort?: 'asc' | 'desc' | string;
  cursor?: number;
}

export interface DateTimeQuery {
  from?: string | null,
  to?: string | null,
  range?: '1H' | '6H' | '12H' | '1D' | '1W' | '1M' | '1Y';
}