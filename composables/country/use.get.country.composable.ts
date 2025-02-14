import { logoutService } from '~/services/auth/logout.service';
import { getCountryService } from '~/services/country/get.country.service';
import type { IStatus } from '~/types/common/State';
import type { CountryDTO } from '~/types/dto/country/country.dto';
import type { PaginatedQuery } from '~/types/dto/pagination.dto';

interface State extends IStatus {
  query: PaginatedQuery
  countries: CountryDTO[]
}

export default function (){
  const { t } = useI18n()
  const state = reactive<State>({
    status: "pending",
    query: {} as PaginatedQuery,
    countries: [] as CountryDTO[]
  });

  const getCountries = async () => {
    const { data, status, message } = await getCountryService({query: state.query})
    
      if (status === "success") {
        state.countries = data?.items as CountryDTO[]
      } else if (status === "error")
        ElNotification({
          title: t("something_wrong"),
          message: message,
          type: "error",
        });
  
      state.status = "completed";
  };

  return {
    ...toRefs(state),
    getCountries
  };
}
