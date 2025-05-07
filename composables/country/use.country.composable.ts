import type { Item } from "~/types/common/select.common";
import type { CountryDTO } from "~/types/dto/country/country.dto";

interface Country {
  name: string;
  dialing_code: string;
  uid: string;
}

interface UseCountryComposableReturn {
  countryCodeOptions: Item<string>[];
  countries: CountryDTO[];
  getDefaultCountryCodeUid: (name?: string) => string;
}

export const useCountryComposable = async(): Promise<UseCountryComposableReturn> => {
  const countries = useNuxtApp().$countries as CountryDTO[];

  const countryCodeOptions = countries?.map((country: Country) => ({ label: `${country.name} (${country.dialing_code})`, value: country.uid })) || [];
  
  const getDefaultCountryCodeUid = (name: string = 'cambodia') => {
    return countries?.find((country) => country.name.toLowerCase() === name)?.uid || ''
  }
  
  return {
    countryCodeOptions,
    countries,
    getDefaultCountryCodeUid
  };
};

