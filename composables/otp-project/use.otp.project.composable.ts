import { errorNotification, successNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";
import type { FormInstance, FormRules } from "element-plus";
import type {
  CreateOTPProjectDTO,
  OTPProjectDetailDTO,
  OTPProjectDTO,
  OTPProjectDTOQuery,
} from "~/types/dto/otp.project.dto";
import { createOTPProjectService } from "~/services/otp-project/create.otp.project.service";
import { getOTPService } from "~/services/otp-project/get.otp.project.service";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import { getOTPByIdService } from "~/services/otp-project/get.otp.project.by.id.service";
import { updateOTPService } from "~/services/otp-project/update.otp.project.service";
import { deleteOTPService } from "~/services/otp-project/delete.otp.project.service";
import { updateOTPProjectStatusService } from "~/services/otp-project/update.otp.project.status.service";

interface FormFields {
  name: string;
  senderId: string;
  description: string;
  otpLength: string;
  expirationPeriod: string;
  refCodeLength: string;
  isDefault: boolean;
  message: string;
  ipWhiteList: string[];
  countryCodeUid: string;
}

interface State extends Status {
  formRef: FormInstance | null;
  form: FormFields;
  formRules: FormRules<FormFields>;
  query: OTPProjectDTOQuery;
  otpProjects: PaginatedResult<OTPProjectDTO>;
  otpProject: OTPProjectDetailDTO;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",

    formRef: null,

    form: {
      name: "",
      senderId: "",
      description: "",
      isDefault: true,
      message: "",
      ipWhiteList: [],
      otpLength: "",
      expirationPeriod: "",
      refCodeLength: "",
      countryCodeUid: "",
    },

    formRules: {
      name: [
        {
          required: true,
          min: 1,
          message: t("validate.name_required"),
          trigger: "blur",
        },
      ],
      senderId: [
        {
          required: true,
          min: 1,
          message: t("validate.sender_id_required"),
          trigger: "change",
        },
      ],
      description: [
        {
          required: true,
          min: 1,
          message: t("validate.description_required"),
          trigger: "blur",
        },
      ],
      otpLength: [
        {
          required: true,
          min: 1,
          message: t("validate.otp_length_required"),
          trigger: "change",
        },
      ],
      expirationPeriod: [
        {
          required: true,
          min: 1,
          message: t("validate.expiration_period_required"),
          trigger: "change",
        },
      ],
      refCodeLength: [
        {
          required: true,
          min: 1,
          message: t("validate.ref_code_length_required"),
          trigger: "change",
        },
      ],
      message: [
        {
          required: true,
          min: 1,
          message: t("validate.message_required"),
          trigger: "change",
        },
      ],
      countryCodeUid: [
        {
          required: true,
          min: 1,
          message: t("validate.country_code_required"),
          trigger: "change",
        },
      ],
    },

    otpProjects: {} as PaginatedResult<OTPProjectDTO>,
    otpProject: {} as OTPProjectDetailDTO,

    query: {
      limit: 10,
      page: 1,
    },
  });

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getOTPService({
      query: state.query,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.otpProjects = data as PaginatedResult<OTPProjectDTO>;
    await onSuccess?.();
  };

  const getById = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getOTPByIdService({
      path: { uid },
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.otpProject = data as OTPProjectDetailDTO;
    await onSuccess?.();
  };

  const create = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const payload: CreateOTPProjectDTO = {
      name: state.form.name,
      description: state.form.description,
      sender_id: state.form.senderId,
      otp_digit: Number(state.form.otpLength),
      expiration_period: Number(state.form.expirationPeriod),
      ref_code_digit: Number(state.form.refCodeLength),
      ip_whitelist: state.form.ipWhiteList,
      default_template_enabled: state.form.isDefault,
      message: state.form.message,
      country_code_uid: state.form.countryCodeUid,
    };

    const { data, status, message } = await createOTPProjectService({
      payload,
    });

    state.status = "completed";

    if (status === "error") {
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }

    state.otpProject = data as OTPProjectDetailDTO;
    await onSuccess?.();
    successNotification({
      title: t("notification.created_successfully"),
      message: t("notification.otp_project_created"),
    });
  };

  const update = async (
    uid: string,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = "loading";
      const payload: CreateOTPProjectDTO = {
        name: state.form.name,
        description: state.form.description,
        sender_id: state.form.senderId,
        otp_digit: Number(state.form.otpLength),
        expiration_period: Number(state.form.expirationPeriod),
        ref_code_digit: Number(state.form.refCodeLength),
        ip_whitelist: state.form.ipWhiteList,
        default_template_enabled: state.form.isDefault,
        message: state.form.message,
        country_code_uid: state.form.countryCodeUid,
      };

      const { data, status, message } = await updateOTPService({
        path: { uid },
        payload,
      });
      state.status = "completed";

      if (status === "error") {
        errorNotification({ title: "Something went wrong", message: message });
        await onError?.();
        return;
      }

      state.otpProject = data as OTPProjectDetailDTO;
      await onSuccess?.();
      successNotification({
        title: t("notification.updated_successfully"),
        message: t("notification.otp_project_updated"),
      });
    });
  };

  const updateStatus = async (
    uid: string,
    status: boolean,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const {
      data,
      status: updateError,
      message,
    } = await updateOTPProjectStatusService({
      query: { status },
      path: { uid },
    });

    if (updateError === "error") {
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }

    state.otpProject = data as OTPProjectDetailDTO;
    state.status = "completed";
    await onSuccess?.();
    successNotification({
      title: t("notification.status_updated_successfully"),
    });
  };

  const deleteById = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await deleteOTPService({ path: { uid } });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    await onSuccess?.();
    successNotification({
      title: t("notification.deleted_successfully"),
      message: `${data?.name} has been deleted`,
    });
  };

  const setForm = (data: CreateOTPProjectDTO) => {
    (state.form.name = data.name),
      (state.form.senderId = data.sender_id),
      (state.form.description = data.description),
      (state.form.isDefault = data.default_template_enabled),
      (state.form.message = data.message),
      (state.form.ipWhiteList = data.ip_whitelist),
      (state.form.otpLength = String(data.otp_digit)),
      (state.form.expirationPeriod = String(data.expiration_period)),
      (state.form.refCodeLength = String(data.ref_code_digit)),
      (state.form.countryCodeUid = data.country_code_uid);
  };

  return {
    ...toRefs(state),
    create,
    get,
    getById,
    update,
    updateStatus,
    deleteById,
    setForm,
  };
}
