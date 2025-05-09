import { errorNotification, successNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";
import type { FormInstance, FormRules } from "element-plus";
import type { CreateOTPProjectDTO, OTPProjectDetailDTO, OTPProjectDTO, OTPProjectDTOQuery } from "~/types/dto/otp.project.dto";
import { createOTPProjectService } from "~/services/otp-project/create.otp.project.service";
import { getOTPService } from "~/services/otp-project/get.otp.project.service";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import { getOTPByIdService } from "~/services/otp-project/get.otp.project.by.id.service";
import { updateOTPService } from "~/services/otp-project/update.otp.project.service";
import { deleteOTPService } from "~/services/otp-project/delete.otp.project.service";
import { updateOTPProjectStatusService } from "~/services/otp-project/update.otp.project.status.service";

interface FormFields {
  name: string
  senderId: string
  description: string
  otpLength: string
  expirationPeriod: string
  refCodeLength: string
  isDefault: boolean
  message: string
  ipWhiteList: string[]
  countryCodeUid: string
}

interface State extends Status {
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
  query: OTPProjectDTOQuery
  otpProjects: PaginatedResult<OTPProjectDTO>
  otpProject: OTPProjectDetailDTO
}

export default function () {
  const { t } = useI18n()

  const state = reactive<State>({
    status: "pending",

    formRef: null,

    form: {
      name: '',
      senderId: '',
      description: '',
      isDefault: true,
      message: '',
      ipWhiteList: [],
      otpLength: "",
      expirationPeriod: "",
      refCodeLength: "",
      countryCodeUid: "",
    },

    formRules: {
      name: [
        { required: true, min: 1, message: 'Name is required', trigger: 'blur' }
      ],
      senderId: [
        { required: true, min: 1, message: 'Sender Id is required', trigger: 'blur' }
      ],
      description: [
        { required: true, min: 1, message: 'Description is required', trigger: 'blur' }
      ],
      otpLength: [
        { required: true, min: 1, message: 'Length of OTP is required', trigger: 'blur' }
      ],
      expirationPeriod: [
        { required: true, min: 1, message: 'Expiration period is required', trigger: 'blur' }
      ],
      refCodeLength: [
        { required: true, min: 1, message: 'Length of ref code is required', trigger: 'blur' }
      ],
      message: [
        { required: true, min: 1, message: 'Message is required', trigger: 'blur' }
      ],
      countryCodeUid: [
        { required: true, min: 1, message: 'Country code is required', trigger: 'blur' }
      ]
    },

    otpProjects: {} as PaginatedResult<OTPProjectDTO>,
    otpProject: {} as OTPProjectDetailDTO,

    query: {
      limit: 10,
      page: 1
    }
  });

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getOTPService({ query: state.query })
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t("something_wrong"), message: message })
      await onError?.()
      return
    }

    state.otpProjects = data as PaginatedResult<OTPProjectDTO>
    await onSuccess?.()
  };

  const getById = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getOTPByIdService({ path: { uid } })
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t("something_wrong"), message: message })
      await onError?.()
      return
    }

    state.otpProject = data as OTPProjectDetailDTO
    await onSuccess?.()
  };

  const create = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {

    state.status = 'pending'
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
      country_code_uid: state.form.countryCodeUid
    }

    const { data, status, message } = await createOTPProjectService({ payload })

    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }

    state.otpProject = data as OTPProjectDetailDTO
    await onSuccess?.()
    successNotification({ title: 'Created Successfully', message: 'Otp project has been created!' })
  };

  const update = async (
    uid: string,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {

    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = 'pending'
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
        country_code_uid: state.form.countryCodeUid
      }

      const { data, status, message } = await updateOTPService({ path: { uid }, payload })
      state.status = "completed";

      if (status === "error") {
        errorNotification({ title: t("something_wrong"), message: message })
        await onError?.()
        return
      }

      state.otpProject = data as OTPProjectDetailDTO
      await onSuccess?.()
      successNotification({ title: 'Updated Successfully', message: `OTP project has been updated!` })
    });
  }

  const updateStatus = async (
    uid: string,
    status: boolean,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status: updateError, message } = await updateOTPProjectStatusService({
      query: { status },
      path: { uid }
    })

    if (updateError === "error") {
      errorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }

    state.otpProject = data as OTPProjectDetailDTO
    state.status = "completed";
    await onSuccess?.()
    successNotification({ title: 'Status Updated Successfully!' })
  }

  const deleteById = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await deleteOTPService({ path: { uid } })
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t("something_wrong"), message: message })
      await onError?.()
      return
    }

    await onSuccess?.()
    successNotification({ title: 'Deleted Successfully', message: `${data?.name} has been deleted` })
  }

  const setForm = (data: CreateOTPProjectDTO) => {
    state.form.name = data.name,
    state.form.senderId = data.sender_id,
    state.form.description = data.description,
    state.form.isDefault = data.default_template_enabled,
    state.form.message = data.message,
    state.form.ipWhiteList = data.ip_whitelist,
    state.form.otpLength = String(data.otp_digit),
    state.form.expirationPeriod = String(data.expiration_period),
    state.form.refCodeLength = String(data.ref_code_digit),
    state.form.countryCodeUid = data.country_code_uid
  }

  return {
    ...toRefs(state),
    create,
    get,
    getById,
    update,
    updateStatus,
    deleteById,
    setForm
  };
}