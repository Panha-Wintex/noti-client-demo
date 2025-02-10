export interface IGoogleRegisterRequest {
  brandKey: string;
  clientId: string;
  phone: string;
  type: 'PEOPLE' | 'COMPANY';
}

export interface IGoogleRegisterResponse {
  accessToken: string
}