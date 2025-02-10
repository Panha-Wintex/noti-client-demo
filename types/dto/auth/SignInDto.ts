export interface ISignInRequestDTO {
  brand_key: string,
  username: string,
  password: string,
}

export interface ISignInResponseDTO {
  message: string,
  access_token: string,
  isSuccess: boolean
}