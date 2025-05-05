import { errorNotification, successNotification } from "~/helpers/notification";
import type { Status } from "~/types/common/state.common";
import type { FormInstance, FormRules } from "element-plus";
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import type { CreateOTPProjectDTO } from "~/types/dto/otp.project.dto";
import { createOTPProjectService } from "~/services/otp-project/create.otp.project.service";
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(utc);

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
  template: string
}

interface State extends Status {
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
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
      template: '',
      otpLength: "",
      expirationPeriod: "",
      refCodeLength: ""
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
      message: [ {required: true, min: 1, message: 'Message is required', trigger: 'blur' }],
    }
  });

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
      message: state.form.message
    }

    const { status, message } = await createOTPProjectService({ payload })

    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }

    await onSuccess?.()
    successNotification({ title: 'Created Successfully', message: 'Campaign has been created!' })
  };

  return {
    ...toRefs(state),
    create
  };
}