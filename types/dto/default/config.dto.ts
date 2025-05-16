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
    tax_number: string;
    display: string;
    value: number;
  };
  banner: {
    image: string | null;
    image_en: string | null;
    text: string | null;
    text_en: string | null;
    type: "TEXT" | "IMAGE";
  }[];
}
