import { errorNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";
import { uploadFileService } from "~/services/upload/upload.service";
import type { UploadDTO, Upload } from "~/types/dto/upload/upload";

interface State extends Status {
  form: Upload;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",
    form: {} as Upload,
  });

  const upload = async (
    onSuccess: Function = () => {},
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, message, status } = await uploadFileService({
      payload: state.form,
    });

    if (status === "error") {
      state.status = "completed";
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }
    state.status = "completed";
    await onSuccess(data as UploadDTO[]);
  };

  return { ...toRefs(state), upload };
}
