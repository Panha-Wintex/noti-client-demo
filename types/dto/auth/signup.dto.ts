export interface CreateSignUpDTO {
  brandKey: string,
  email: string,
  password: string,
  confirmPassword: string,
  country_code_uid: string,
  fullName: string,
  phone: string,
  type: string
}

export interface SignUpDTO {
  accessToken: string
}