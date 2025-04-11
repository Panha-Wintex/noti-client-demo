import type { Status } from '~/types/common/state.common';
import type { PaginatedQuery, PaginatedResult } from '~/types/dto/pagination.dto';
import { ErrorNotification } from '~/helpers/notification';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce';
import type { BlackListDTO } from '~/types/dto/blacklist/blacklist.dto';
import { getBlacklistService } from '~/services/blacklist/get.blacklist.service';

interface State extends Status {
  blacklist: PaginatedResult<BlackListDTO>
  query: PaginatedQuery
}

const state = reactive<State>({
  status: "pending",
  blacklist: {} as PaginatedResult<BlackListDTO>,
  query: { limit: 10, page: 1 } 
});

export default function () {
  const { t } = useI18n()

  const get = async (
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getBlacklistService({ query: state.query })
    state.status = "completed";

    if(status === "error"){ 
      ErrorNotification({title: t('something_wrong'), message: message as string})
      await onError?.()
      return
    }

    state.blacklist = data as PaginatedResult<BlackListDTO> 
    await onSuccess?.()
  }

  watch(
    () => state.query, 
    useDebounceFn(async () => await get(), DEFAULT_DEBOUNCE_MS), 
    { deep: true }
  );

  return {
    ...toRefs(state),
    get,
  };
}
