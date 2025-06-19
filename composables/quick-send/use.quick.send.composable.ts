import type { FormInstance, FormRules } from "element-plus";
import type { Status } from "~/types/common/state.common";
import { errorNotification, successNotification } from "~/helpers/notification";
import type { CreateQuickSendDTO } from "~/types/dto/quick-send/quick.send.dto";
import { createQuickSendService } from "~/services/quick-send/create.quick.send.service";
import { MAXIMUM_RECEIVER } from "~/utils/constants/sms.constant";

interface FormFields {
  receiver: string;
  senderId: string;
  message: string;
  countryUid: string;
}

interface State extends Status {
  formRef: FormInstance | null;
  form: FormFields;
  formRules: FormRules<FormFields>;
}

function receiverValidator(rule: any, value: any, callback: any) {
  const numbers = value
    .split(/[,|. ]+/)
    .map((num: string) => num.trim())
    .filter((num: string) => num.length > 0);

  if (numbers.length > MAXIMUM_RECEIVER) {
    callback(
      new Error(`You can only enter up to ${MAXIMUM_RECEIVER} phone numbers.`)
    );
    return;
  }

  // Check if the user is continuously pressing delimiters
  const lastChar = value.trim().slice(-1);
  if (
    [",", "|", ".", " "].includes(lastChar) &&
    numbers.length === MAXIMUM_RECEIVER
  ) {
    callback(
      new Error("You have reached the maximum number of phone numbers.")
    );
    return;
  }

  callback();
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",

    formRef: null,

    form: {
      receiver: "",
      senderId: "",
      message: "",
      countryUid: "",
    },

    formRules: {
      receiver: [
        {
          required: true,
          message: t("validate.receiver_required"),
          trigger: "blur",
        },
        { validator: receiverValidator, trigger: ["blur", "change"] },
        {
          validator: (rule: any, value: string, callback: any) => {
            if (!state.form.countryUid) {
              callback(new Error(t("Country code is required")));
            } else {
              callback();
            }
          },
          trigger: ['change']
        }
      ],
      senderId: [
        {
          required: true,
          min: 1,
          message: t("validate.sender_id_required"),
          trigger: "change",
        },
      ],
      message: [
        {
          required: true,
          min: 1,
          message: t("validate.message_required"),
          trigger: "blur",
        },
      ],
      countryUid: [
        {
          required: true,
          min: 1,
          message: t("validate.country_code_required"),
          trigger: "change",
        },
      ],
    },
  });

  const create = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'loading'
      const payload: CreateQuickSendDTO = {
        recipient: state.form.receiver,
        sender_id: state.form.senderId,
        message: state.form.message,
        country_code_uid: state.form.countryUid
      }

    const { data, status, message } = await createQuickSendService({ payload });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    await onSuccess?.();
    successNotification({
      title: t("notification.created_successfully"),
      message: t("notification.quick_send_created"),
    });
  };

  const reset = () => {
    state.form.receiver = "";
    state.form.senderId = "";
    state.form.message = "";
    state.form.countryUid = "";
  };

  return {
    ...toRefs(state),
    reset,
    create,
  };
}
