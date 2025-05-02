export interface CreateResetPasswordDTO {
  oldPassword: string,
  newPassword: string,
  confirmPassword: string
}