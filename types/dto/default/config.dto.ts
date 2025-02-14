export interface IConfig {
  brand_key: string;
  site_country: string;
  logo: {
    light: string;
    dark: string;
  };
  name: string;
  favicon: string;
}

export interface IConfigDTO {
  isSuccess: boolean;
  data: IConfig;
}