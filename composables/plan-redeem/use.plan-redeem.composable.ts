import { getCurrentPlanRedeemService } from '~/services/plan-redeem/get.current.plan-redeem.service';
import type { Status } from '~/types/common/state.common';
import type { CurrentPlanRedeemDTO } from '~/types/dto/plan-redeem/plan-redeem.dto';

interface State extends Status {
  currentPlan : CurrentPlanRedeemDTO | null
}

const state = reactive<State>({
  status: "pending",
  currentPlan: null 
});

export default function (){
  const { t } = useI18n()
  
  const getCurrentPlanRedeem = async () => {
    const { data, status, message } = await getCurrentPlanRedeemService()
    
      if (status === "success") {
        state.currentPlan = data as CurrentPlanRedeemDTO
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
    getCurrentPlanRedeem
  };
}
