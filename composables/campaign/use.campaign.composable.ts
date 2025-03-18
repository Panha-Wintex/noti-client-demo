import { ErrorNotification } from "~/helpers/notification";
import { getCampaignService } from "~/services/campaign/get.campaign.service";
import type { Status } from "~/types/common/state.common";
import type { CampaignDTO } from "~/types/dto/campaign/campaign.dto";
import type { DateTimeQuery, PaginatedQuery, PaginatedResult } from "~/types/dto/pagination.dto";
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce";

interface CampaignQuery extends PaginatedQuery, DateTimeQuery {}

interface State extends Status {
  campaigns: PaginatedResult<CampaignDTO>
  query: CampaignQuery
}

const state = reactive<State>({
  status: "pending",
  campaigns: {} as PaginatedResult<CampaignDTO>,
  query: {
    limit: 10,
    page: 1
  }
});

export default function () {
  const { t } = useI18n()

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getCampaignService({query: state.query})
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }

    if(data){
      state.campaigns = data 
      await onSuccess?.()
    }
  }

  watch(
    () => state.query, 
    useDebounceFn(async () => await get(), DEFAULT_DEBOUNCE_MS), 
    { deep: true }
  );

  return {
    ...toRefs(state),
    get
  };
}