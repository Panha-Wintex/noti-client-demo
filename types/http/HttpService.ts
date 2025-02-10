export interface IRequestService<T> {
  payload: T
}

export interface IResponseService<T> {
  status: string;
  message?: string;
  data?: T
}