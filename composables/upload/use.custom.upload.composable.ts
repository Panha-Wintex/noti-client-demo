import { errorNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";
import { customUploadService } from "~/services/upload/custom.upload.service";
import { type UploadRequestOptions } from "element-plus";
import type { UploadDTO } from "~/types/dto/upload/upload";

interface State extends Status {}

type UploadResponse = UploadDTO[] | null

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",
  });

  const upload = async (
    options: UploadRequestOptions,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ): Promise<UploadResponse> => {
    state.status = "loading";

    const formData = new FormData();
    formData.append("type", (options.data?.type as string) || "");
    formData.append(`file`, options.file);

    const { data, message, status } = await customUploadService({payload: formData});

    if (status === "error") {
      state.status = "completed";
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return null
    }
    state.status = "completed";
    await onSuccess?.();

    return data as UploadDTO[]
  };

  return { ...toRefs(state), upload };
}
