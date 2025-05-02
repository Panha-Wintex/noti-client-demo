export interface ConfigDTO {
  brand_key: string;
  site_country: string;
  logo: {
    light: string;
    dark: string;
  };
  name: string;
  favicon: string;
  vat: {
    tax_number: string,
    display: string,
    value: number
  }
}
