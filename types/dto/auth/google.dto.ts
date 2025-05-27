import type { Result } from "../result.dto";

export interface CreateGoogleRegisterDTO {
  brandKey: string;
  clientId: string;
  country_code_uid: string;
  phone: string;
  type: "PEOPLE" | "COMPANY";
}

export interface GoogleRegisterDTO {
  accessToken: string;
}

export interface CreateGoogleSignIn {
  store_token: string;
  brand_key: string;
}

export interface GoogleSignInDTO extends Result {
  access_token: string | null;
}

export interface GoogleClientPath {
  googleAccessToken: string;
}

export interface GoogleClientDTO {
  email: string;
  name: string;
}
