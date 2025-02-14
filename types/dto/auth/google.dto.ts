export interface IGoogleRegisterRequest {
  brandKey: string;
  clientId: string;
  country_code_uid: string;
  phone: string;
  type: 'PEOPLE' | 'COMPANY';
}

export interface IGoogleRegisterResponse {
  accessToken: string
}