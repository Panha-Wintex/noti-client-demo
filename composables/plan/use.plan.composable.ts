import { getPlanService } from '~/services/plan/get.plan.service';
import type { Status } from '~/types/common/state.common';
import type { PaginatedQuery } from '~/types/dto/pagination.dto';
import type { PlanDTO } from '~/types/dto/plan/plan.dto';

interface State extends Status {
  query: PaginatedQuery
  plans: PlanDTO[]
}

export default function (){
  const { t } = useI18n()
  const state = reactive<State>({
    status: "pending",
    query: {} as PaginatedQuery,
    plans: [] as PlanDTO[]
  });

  const getPlans = async () => {
    const { data, status, message } = await getPlanService({query: state.query})
    
      if (status === "success") {
        state.plans = data?.items as PlanDTO[]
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
    getPlans
  };
}
