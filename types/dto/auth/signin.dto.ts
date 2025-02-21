export interface CreateSignInDTO {
  brand_key: string,
  username: string,
  password: string,
}

export interface SignInDTO {
  message: string,
  access_token: string,
  isSuccess: boolean
}