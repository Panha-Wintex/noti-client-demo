export interface ProfileMeDTO {
  permissions: string[];
  user: {
    uid: string;
    fullname: string;
    credit: number;
    type: string;
    brand_uid: string;
    kyc_status: string;
    avatar: string;
  };
  web_config: {
    brand_key: string;
    name: string;
    logo: {
      light: string;
      dark: string;
    };
    favicon: string;
    site_country: string;
    contact: {
      contact_site: string;
    };
    purchase: {
      sms_market_price: string;
    };
    vat: {
      tax_number: string;
      display: string;
      value: number;
    };
  };
}
