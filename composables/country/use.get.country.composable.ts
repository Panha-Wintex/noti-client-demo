import { getCountryService } from '~/services/country/get.country.service';
import type { Status } from '~/types/common/state.common';
import type { CountryDTO } from '~/types/dto/country/country.dto';
import type { PaginatedQuery } from '~/types/dto/pagination.dto';

interface State extends Status {
  query: PaginatedQuery
  countries: CountryDTO[]
}

export default function (){
  const { t } = useI18n()
  const state = reactive<State>({
    status: "pending",
    query: {
      q: 'cambodia',
      limit: 0
    } as PaginatedQuery,
    countries: [] as CountryDTO[]
  });

  const getCountries = async () => {
    const { data, status, message } = await getCountryService({query: state.query})
    
      if (status === "success") {
        state.countries = data?.items as CountryDTO[]
      } else if (status === "error") {
        ElNotification({
          title: t("something_wrong"),
          message: message,
          type: "error",
        });
      }
      state.status = "completed";
  };

  return {
    ...toRefs(state),
    getCountries
  };
}
