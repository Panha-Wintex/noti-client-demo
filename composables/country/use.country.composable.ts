import { errorNotification } from "~/helpers/notification";
import { getCountryService } from "~/services/country/get.country.service";
import type { CountryDTO, CountryQuery } from "~/types/dto/country/country.dto";

interface Country {
  name: string;
  dialing_code: string;
  uid: string;
}

export const useCountryComposable = () => {
  const state = reactive(
    {
      countries: [] as CountryDTO[],
      query: {
        order: 'name',
        sort: 'asc',
        limit: 400,
        page: 1,
      } as CountryQuery
    }
  )

  const countryCodeOptions = computed(() =>
    state.countries?.map((country: Country) => ({
      label: `${country.name} (${country.dialing_code})`,
      value: country.uid
    })) || []
  );

  const getDefaultCountryCodeUid = (name: string = 'cambodia') => {
    return state.countries?.find((country) => country.name.toLowerCase() === name)?.uid || ''
  }

  const get = async (
    brand_key: string,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {

    const query: CountryQuery = {
      ...state.query,
      brand_key: brand_key,
    }
    const { data, status, message } = await getCountryService({ query })

    if (status === "error") {
      errorNotification({
        title: "Error",
        message: message as string,
      });
      onError?.();
      return null;
    }

    onSuccess?.()
    state.countries = data?.items || []
  }

  return {
    countryCodeOptions,
    ...toRefs(state),
    getDefaultCountryCodeUid,
    get,
  };
};

