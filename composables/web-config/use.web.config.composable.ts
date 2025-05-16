import type { ConfigDTO } from "~/types/dto/default/config.dto";

interface UseCountryComposableReturn {
  config: ConfigDTO
}

export const useWebConfigComposable = async(): Promise<UseCountryComposableReturn> => {
  const config = useNuxtApp().$webConfig as ConfigDTO
  
  return {
    config
  };
};

