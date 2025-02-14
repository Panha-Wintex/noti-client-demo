import { logoutService } from '~/services/auth/logout.service';
import { getCountryByIdService } from '~/services/country/get.country.by.id.service';
import { getCountryService } from '~/services/country/get.country.service';
import type { IStatus } from '~/types/common/State';
import type { CountryDetailDTO, CountryDTO } from '~/types/dto/country/country.dto';

interface State extends IStatus {
  countryDetail: CountryDetailDTO
}

export default function (){
  const { t } = useI18n()
  const state = reactive<State>({
    status: "pending",
    countryDetail: {} as CountryDetailDTO
  });

  const getCountryById = async (uid: string) => {
    const { data, status, message } = await getCountryByIdService(uid)
      if (status === "success") {
        state.countryDetail = data as CountryDetailDTO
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
    getCountryById
  };
}
