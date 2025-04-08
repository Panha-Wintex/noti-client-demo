import type { FormInstance, FormRules, UploadUserFile } from 'element-plus';
import type { Status } from '~/types/common/state.common';
import type { SenderCategory, SenderDTO, SenderQuery } from '~/types/dto/sending/sender.dto';
import type { PaginatedResult } from '~/types/dto/pagination.dto';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce';
import { ErrorNotification } from '~/helpers/notification';
import type { ContactGroupDTO, ContactGroupQuery } from '~/types/dto/contact/contact.group.dto';
import { getContactGroupService } from '~/services/contact/get.group.contact.service';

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
  contactGroup: ContactGroupDTO
  query: ContactGroupQuery
  contactGroups: PaginatedResult<ContactGroupDTO>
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
  contactGroup: {} as ContactGroupDTO,
  contactGroups: {} as PaginatedResult<ContactGroupDTO>,
  query: {
    limit: 10,
    page: 1
  } as SenderQuery,
});

export default function () {
  const { t } = useI18n()

  const get = async (
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getContactGroupService({ query: state.query })
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({title: t("something_wrong"), message: message})
      await onError?.()
      return
    }

    state.contactGroups = data as PaginatedResult<ContactGroupDTO>
    await onSuccess?.()
  };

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
    useDebounceFn(async () => await get(), DEFAULT_DEBOUNCE_MS), 
    { deep: true }
  );

  return {
    ...toRefs(state),
    reset,
    get,
    setFormData
  };
}
