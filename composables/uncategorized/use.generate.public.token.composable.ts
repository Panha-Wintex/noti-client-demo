import type { generateToken } from "~/types/dto/uncategorized";
import { generateTokenService } from "~/services/uncategorized/generate.public.token.service";
import { errorNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";

const state = reactive<Status>({
  status: "pending",
});

export default function () {
  const { t } = useI18n();

  const generatePublicToken = async (
    onSuccess: (res: generateToken) => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await generateTokenService();
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }
    await onSuccess(data as generateToken);
  };

  return {
    ...toRefs(state),
    generatePublicToken,
  };
}
