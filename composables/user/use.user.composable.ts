import type { FormInstance, FormRules, UploadUserFile } from "element-plus";
import { errorNotification, successNotification } from "~/helpers/notification";
import { getUserService } from "~/services/user/get.user.service";
import { updateUserService } from "~/services/user/update.user.service";
import type { Member } from "~/types/common/member.common";
import type { Status } from "~/types/common/state.common";
import type { UpdateUserDTO, UserDTO } from "~/types/dto/user/user.dto";

interface FormFields {
  email: string;
  fullname: string;
  countryUid: string;
  phone: string;
  type: Member;
  document?: UploadUserFile[] | null;
}

interface State extends Status {
  formRef: FormInstance | null;
  form: FormFields;
  formRules: FormRules<FormFields>;
  user: UserDTO;
}

export default function () {
  const { t } = useI18n()

  const state = reactive<State>({
    status: "pending",
    formRef: null,
    form: {
      email: "",
      fullname: "",
      countryUid: "",
      phone: "",
      type: "PEOPLE",
      document: [],
    },
    formRules: {
      email: [
        {
          required: true,
          min: 1,
          message: t("validate.email_is_required"),
          trigger: "blur",
        },
      ],
      fullname: [
        {
          required: true,
          min: 1,
          message: t("validate.fullname_is_required"),
          trigger: "blur",
        },
      ],
      phone: [
        {
          required: true,
          min: 1,
          message: t("validate.phone_is_required"),
          trigger: "blur",
        },
        {
          validator: (rule: any, value: string, callback: any) => {
            if (!value) {
              callback();
              return;
            }
            
            if (!state.form.countryUid) {
              callback(new Error(t("Country code is required")));
            } else {
              callback();
            }
          },
          trigger: ['change']
        }
      ],
      type: [
        {
          required: true,
          min: 1,
          message: t("validate.member_type_is_required"),
          trigger: "blur",
        },
      ],
    },
    user: {} as UserDTO,
  });

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getUserService();
    state.status = "completed";

    if (status === "error") {
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }

    if (data) {
      state.user = data as UserDTO;
    }

    await onSuccess?.();
  };

  const setForm = async(data: UserDTO | null) => {
    state.form.fullname = data?.fullname ?? "";
    state.form.email = data?.email ?? "";
    state.form.phone = data?.phone ?? "";
    state.form.type = (data?.type as Member) ?? "PEOPLE";
    state.form.countryUid = data?.country_code_uid ?? "";
  };

  const update = async (
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = "loading";
      const payload: UpdateUserDTO = {
        email: state.form.email,
        fullname: state.form.fullname,
        country_code_uid: state.form.countryUid,
        phone: state.form.phone,
        type: state.form.type,
      };

      if (state.form.document && state.form.document.length > 0) {
        //@ts-ignore
        payload.avatar = state.form.document[0].response.data[0]
          .filePath as string;
      }

      const { data, status, message } = await updateUserService({ payload });
      state.status = "completed";

      if (status === "error") {
        errorNotification({ title: "Something went wrong", message: message });
        await onError?.();
        return;
      }

      state.user = data as UserDTO;
      await onSuccess?.();
      successNotification({
        title: t("notification.updated_successfully"),
        message: t("notification.profile_updated"),
      });
    });
  };

  return {
    ...toRefs(state),
    setForm,
    get,
    update,
  };
}
