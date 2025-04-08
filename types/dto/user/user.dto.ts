export interface UserDTO {
  uid: string;
  email: string;
  fullname: string;
  country_code_uid: string | null;
  phone: string;
  credit: number;
  address: {
    tax_id: string | null;
  };
  type: string;
  brand_uid: string;
  is_enabled: boolean;
  current_plan_redeem_uid: string | null;
  image: {
    file_path: string | null;
    signed_utl: string | null;
  };
}