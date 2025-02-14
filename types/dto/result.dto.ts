export interface Result<T>{
  message: string,
  isSuccess: boolean,
  data: T
}