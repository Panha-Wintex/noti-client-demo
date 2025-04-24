import type { FormInstance, FormRules } from 'element-plus';
import type { Status } from '~/types/common/state.common';
import { ErrorNotification, SuccessNotification } from '~/helpers/notification';
import type { CreateQuickSendDTO } from '~/types/dto/quick-send/quick.send.dto';
import { createQuickSendService } from '~/services/quick-send/create.quick.send.service';
import type { CountryDTO } from '~/types/dto/country/country.dto';
import { receiverValidator } from '~/helpers/validator';

interface FormFields {
  receiver: string
  senderId: string
  message: string
  countryCode: CountryDTO
}

interface State extends Status {
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
  maximumReceiver: number
  maximumMessage: number
}

const state = reactive<State>({
  status: "pending",

  formRef: null,

  form: {
    receiver: '',
    senderId: '',
    message: '',
    countryCode: {} as CountryDTO
  },

  formRules: {
    receiver: [
      { required: true, message: 'Please enter at least one phone number' , trigger: 'blur' },
      { validator: receiverValidator, trigger:['blue', 'change']}
    ],
    senderId: [
      { required: true, min: 1, message: 'Sender Id is required', trigger: 'blur' }
    ],
    message: [
      { required: true, min: 1, message: 'Message is required', trigger: 'blur' }
    ],
    countryCode: [
      { required: true, min: 1, message: 'Country code is required', trigger: 'blur' }
    ],
  },

  maximumReceiver: 10000,
  maximumMessage: 160
});

export default function () {
  const { t } = useI18n()

  const create = async (
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
      const payload: CreateQuickSendDTO = {
        recipient: state.form.receiver,
        sender_id: state.form.senderId,
        message: state.form.message,
        country_code_uid: state.form.countryCode.uid
      }

      const { data, status, message } = await createQuickSendService({ payload })
      state.status = "completed";

      if (status === "error") {
        ErrorNotification({title: t("something_wrong"), message: message})
        await onError?.()
        return
      }

      await onSuccess?.()
      SuccessNotification({ title: 'Created Successfully', message: 'Quick send has been created!'})
  };

  const reset = () => {
    state.form.receiver = ''
    state.form.senderId = ''
    state.form.message = ''
    state.form.countryCode = {} as CountryDTO
  }

  return {
    ...toRefs(state),
    reset,
    create,
  };
}
