import type { Item } from "~/types/common/select.common";
import type { CountryDTO } from "~/types/dto/country/country.dto";

interface Country {
  name: string;
  dialing_code: string;
  uid: string;
}

interface UseCountryComposableReturn {
  countryCodeOptions: Item<string>[];
  countries: CountryDTO[]
}

export const useCountryComposable = async(): Promise<UseCountryComposableReturn> => {
  const countries = useNuxtApp().$countries as CountryDTO[];
  const countryCodeOptions = countries?.map((country: Country) => ({ label: `${country.name} (${country.dialing_code})`, value: country.uid })) || [];

  return {
    countryCodeOptions,
    countries
  };
};

