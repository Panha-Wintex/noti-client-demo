export interface Result<T = undefined>{
  message: string,
  isSuccess: boolean,
  data: T
}