import { getSenderByIdService } from '~/services/sending/get.sender.by.id.service';
import type { Status } from '~/types/common/state.common';
import type { SenderDTO } from '~/types/dto/sending/sender.dto';

interface State extends Status {
  sender: SenderDTO
}

export default function (){
  const { t } = useI18n()
  const state = reactive<State>({
    status: "pending",
    sender: {} as SenderDTO
  });

  const getSenders = async (uid: string) => {
    const { data, status, message } = await getSenderByIdService({ path : { uid } })
    
      if (status === "success") {
        state.sender = data as SenderDTO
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
    getSenders
  };
}
