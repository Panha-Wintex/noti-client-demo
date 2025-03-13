import type { FormInstance, FormRules, UploadUserFile } from 'element-plus';
import { createSenderService } from '~/services/sending/create.sender.service';
import type { Status } from '~/types/common/state.common';
import type { CreateSenderDTO, SenderCategory, SenderDTO, SenderQuery } from '~/types/dto/sending/sender.dto';
import type { PaginatedResult } from '~/types/dto/pagination.dto';
import { getSenderService } from '~/services/sending/get.sender.service';
import { getSenderByIdService } from '~/services/sending/get.sender.by.id.service';
import { updateSenderService } from '~/services/sending/update.sender.service';
import { deleteSenderByIdService } from '~/services/sending/delete.sender.by.id.service';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce';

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
  query: SenderQuery
  senders: PaginatedResult<SenderDTO>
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
  },

  sender: {} as SenderDTO,

  query: {
    limit: 10,
    page: 1
  } as SenderQuery,

  senders: {} as PaginatedResult<SenderDTO>

});


export default function () {
  const { t } = useI18n()

  const getSender = async (uid: string) => {
    const { data, status, message } = await getSenderByIdService({ path: { uid } })

    if (status === "success") {
      state.sender = data as SenderDTO
    } else if (status === "error") {
      ElNotification({
        title: t("something_wrong"),
        message: message,
        type: "error",
      });
    }
    state.status = "completed";
  };

  const getSenders = async () => {
    const { data, status, message } = await getSenderService({ query: state.query })

    if (status === "success") {
      state.senders = data as PaginatedResult<SenderDTO>
    } else if (status === "error") {
      ElNotification({
        title: t("something_wrong"),
        message: message,
        type: "error",
      });
    }
    state.status = "completed";
  };

  const createSender = async () => {
    state.status = 'pending'
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) {
        return
      }

      const payload: CreateSenderDTO = {
        sender_id: state.form.sender,
        company_name: state.form.company,
        category: state.form.category,
        text_snippet: state.form.example
      }

      if (state.form.document && state.form.document.length > 0) {
        //@ts-ignore
        payload.document = state.form.document[0].response.data[0].filePath as string
      }

      if (state.form.companyLink) {
        payload.url_link_text = state.form.companyLink as string
      }

      const { data, status, message } = await createSenderService({ payload })

      if (status === "success") {
        state.sender = data as SenderDTO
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

  const updateSender = async (uid: string) => {
    state.status = 'pending'
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) {
        return
      }

      const payload: CreateSenderDTO = {
        sender_id: state.form.sender,
        company_name: state.form.company,
        category: state.form.category,
        text_snippet: state.form.example
      }

      if (state.form.document && state.form.document.length > 0) {
        //@ts-ignore
        payload.document = state.form.document[0].response.data[0].filePath as string
      }

      if (state.form.companyLink) {
        payload.url_link_text = state.form.companyLink as string
      }

      const { data, status, message } = await updateSenderService({ path: { uid }, payload })

      if (status === "success") {
        state.sender = data as SenderDTO
      } else if (status === "error") {
        ElNotification({
          title: t("something_wrong"),
          message: message,
          type: "error",
        });
      }
      state.status = "completed";
    });
  }

  const deleteSender = async(uid: string) => {
    const { data, status, message } = await deleteSenderByIdService({ path: { uid } })

    if (status === "success") {
      ElNotification({
        title: 'Deleted Successfully',
        message: `${data?.sender_id} has been deleted`,
        type: "success",
      });
    } else if (status === "error") {
      ElNotification({
        title: t("something_wrong"),
        message: message,
        type: "error",
      });
    }
    state.status = "completed";
  }

  const reset = () => {
    state.form.sender = ''
    state.form.company = ''
    state.form.category = 'MKT'
    state.form.document = []
    state.form.companyLink = null
    state.form.example = null
  }

  const setFormData = (data: SenderDTO) => {
    state.form.sender = data.sender_id
    state.form.company = data.company_name
    state.form.category = data.category as SenderCategory
    state.form.companyLink = data.url_link_text 
    state.form.example = data.text_snippet
  } 

  watch(
    () => state.query,
    useDebounceFn(async () => {
      await getSenders();
    }, DEFAULT_DEBOUNCE_MS), 
    { deep: true }
  );

  return {
    ...toRefs(state),
    reset,
    createSender,
    updateSender,
    getSender,
    getSenders,
    deleteSender,
    setFormData
  };
}
