export interface ISignUpRequestDTO {
  brandKey: string,
  email: string,
  password: string,
  confirmPassword: string,
  fullName: string,
  phone: string,
  type: string
}

export interface ISignUpResponseDTO {
  accessToken: string
}