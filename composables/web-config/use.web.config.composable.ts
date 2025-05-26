import { errorNotification } from "~/helpers/notification";
import { getConfigService } from "~/services/default/get.config.service";
import type { ConfigDTO } from "~/types/dto/default/config.dto";

export const useWebConfigComposable = () => {
   const state = reactive(
    {
      config: {} as ConfigDTO,
    }
   )
  
  const get = async() => {
    const { data, message, status } = await getConfigService();
    
    if (status === "error") {
      errorNotification({
        title: "Error",
        message: message as string,
      });
      return null;
    }
    
    state.config = data as ConfigDTO;
  }
  
  return {
    ...toRefs(state),
    get
  };
};

