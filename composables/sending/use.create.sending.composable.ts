import type { FormInstance, FormRules, UploadUserFile } from 'element-plus';
import { createSenderService } from '~/services/sending/create.sender.service';
import type { Status } from '~/types/common/state.common';
import type { CreateSenderDTO, SenderCategory, SenderDTO } from '~/types/dto/sending/sender.dto';
import useGetSendingComposable from './use.get.sending.composable';
import useCreateSendingComposable from '~/composables/sending/use.create.sending.composable'

interface FormFields {
  sender: string;
  company: string;
  category: SenderCategory;
  document?: UploadUserFile[] | null;
  companyLink?: string | null;
  example: string | null;
}

interface State extends Status {
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
  sender: SenderDTO
}

const state = reactive<State>({
  status: "pending",

  formRef: null,

  form: {
    sender: '',
    company: '',
    category: 'MKT',
    document: [],
    companyLink: null,
    example: null,
  },

  sender: {} as SenderDTO,

  formRules: {
    sender: [
      { required: true, min: 1, message: 'Sender is required', trigger: 'blur' }
    ],
    company: [
      { required: true, min: 1, message: 'Company name is required', trigger: 'blur' }
    ],
    category: [
      { required: true, min: 1, message: 'Category is required', trigger: 'blur' }
    ],
  }
});

export default function (){
  const { t } = useI18n()
  const useGetSending = useGetSendingComposable()
  const { isModalOpen } = storeToRefs(useModalStore())

  const createSender = async () => {
    if (!state.formRef) return;
    
    await state.formRef.validate(async(valid, fields) => {
      if (!valid) {
        return
      }

      const payload: CreateSenderDTO = {
        sender_id: state.form.sender,
        company_name: state.form.company,
        category: state.form.category,
        text_snippet: state.form.example
      }

      if(state.form.document && state.form.document.length > 0) {
        //@ts-ignore
        payload.document = state.form.document[0].response.data[0].filePath as string
      }

      if(state.form.companyLink){
        payload.url_link_text = state.form.companyLink as string
      }

      const { data, status, message } = await createSenderService({ payload })

      if (status === "success") {
        state.sender = data as SenderDTO

        await useGetSending.getSenders()
        console.log({sender: state.sender})
        isModalOpen.value = false
        
      } else if (status === "error") {
        ElNotification({
          title: t("something_wrong"),
          message: message,
          type: "error",
        });
      }
      state.status = "completed";
    });
  };

  const reset = () => {
    state.form.sender = ''
    state.form.company = ''
    state.form.category = 'MKT'
    state.form.document = []
    state.form.companyLink = null
    state.form.example = null
  }

  return {
    ...toRefs(state),
    reset,
    createSender
  };
}
