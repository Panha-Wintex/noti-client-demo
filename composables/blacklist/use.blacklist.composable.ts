import type { Status } from '~/types/common/state.common';
import type { PaginatedQuery, PaginatedResult } from '~/types/dto/pagination.dto';
import { errorNotification } from '~/helpers/notification';

import type { BlackListDTO } from '~/types/dto/blacklist/blacklist.dto';
import { getBlacklistService } from '~/services/blacklist/get.blacklist.service';

interface State extends Status {
  blacklist: PaginatedResult<BlackListDTO>
  query: PaginatedQuery
}

export default function useBlacklistComposable() {
  const { t } = useI18n()

  const state = reactive<State>({
    status: "loading",
    blacklist: {} as PaginatedResult<BlackListDTO>,
    query: {
      limit: 10,
      page: 1,
      q: ''
    } 
  });

  const get = async (
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    state.status = 'loading'
    const { data, status, message } = await getBlacklistService({ query: state.query })
    state.status = "completed";

    if(status === "error"){ 
      errorNotification({title: t('something_wrong'), message: message as string})
      await onError?.()
      return
    }

    state.blacklist = data as PaginatedResult<BlackListDTO> 
    await onSuccess?.()
  }

  return {
    ...toRefs(state),
    get,
  };
}

