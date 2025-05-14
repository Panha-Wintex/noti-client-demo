import { getCreditReportService } from '~/services/dashboard/get.credit.report.service';
import { getDashboardCardService } from '~/services/dashboard/get.dashboard.card.service';
import type { Status } from '~/types/common/state.common';
import type { DashboardCardDTO, DashboardCardQuery } from '~/types/dto/dashboard.card.dto';

interface State extends Status {
  query: DashboardCardQuery
  report: DashboardCardDTO
}

export default function (){
  const { t } = useI18n()
  const state = reactive<State>({
    status: "pending",
    query: {} as DashboardCardQuery,
    report: {} as DashboardCardDTO
  });

  const get = async (
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    const { data, status, message } = await getDashboardCardService({query: state.query})
    
      if (status === "success") {
        state.report = data as DashboardCardDTO
        await onSuccess?.()
      } else if (status === "error") {
        await onError?.()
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
    get
  };
}
