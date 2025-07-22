import { errorNotification } from "~/helpers/notification";
import { getProfileMeService } from "~/services/profile/get.profile.me.service";
import type { ProfileMeDTO } from "~/types/dto/profile.me.dto";

export const useProfileMeComposable = () => {
  const usePermissions = usePermissionsStore();

  const state = reactive({
    profile: {} as ProfileMeDTO,
  });

  const get = async (
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    const { data, message, status } = await getProfileMeService();

    if (status === "error") {
      errorNotification({
        title: "Error",
        message: message as string,
      });
      onError?.();
      return null;
    }

    usePermissions.permission = data?.permissions ?? [];
    state.profile = data as ProfileMeDTO;
    onSuccess?.();
  };

  return {
    ...toRefs(state),
    get,
  };
};
