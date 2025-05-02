import type { Member } from "~/types/common/member.common";

export interface UserDTO {
  uid: string;
  email: string;
  fullname: string;
  country_code_uid: string | null;
  phone: string;
  credit: number;
  address: UserAddressDTO;
  type: string;
  brand_uid: string;
  is_enabled: boolean;
  current_plan_redeem_uid: string | null;
  image: {
    file_path: string | null;
    signed_utl: string | null;
  };
}

export interface UpdateUserDTO {
  email: string
  fullname: string
  country_code_uid: string
  phone: string
  type: Member
  avatar?: string
}

export interface UserAddressDTO {
  line_1: string;
  line_2: string;
  district: string;
  province: string;
  postal_code: string;
  country: string;
  website: string;
  tax_id: string;
  business_type: string;
  fullname: string;
}