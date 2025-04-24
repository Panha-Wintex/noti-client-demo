import type { FormInstance, FormRules } from 'element-plus';
import type { Status } from '~/types/common/state.common';
import type { PaginatedQuery, PaginatedResult } from '~/types/dto/pagination.dto';
import { ErrorNotification, SuccessNotification } from '~/helpers/notification';
import { getTemplateByIdService } from '~/services/template/get.template.by.id.service';
import type { CreateTemplateDTO, TemplateDTO } from '~/types/dto/template/template.dto';
import { getTemplateService } from '~/services/template/get.template.service';
import { createTemplateService } from '~/services/template/create.template.service';
import { updateTemplateService } from '~/services/template/update.template.service';
import { deleteTemplateByIdService } from '~/services/template/delete.template.by.id.service';
import { useDebounceFn } from '@vueuse/core';
import { updateTemplateStatusService } from '~/services/template/update.template.status.service';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';

interface FormFields {
  name: string;
  message: string;
  status: boolean;
}

interface State extends Status {
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
  template: TemplateDTO
  templates: PaginatedResult<TemplateDTO>
  query: PaginatedQuery
  maxMessageLength: number
}

const state = reactive<State>({
  status: "pending",
  formRef: null,
  form: {
    name: '',
    message: '',
    status: true
  },
  formRules: {
    name: [{ required: true, min: 1, message: 'Name is required', trigger: 'blur' }],
    message: [
      { required: true, message: 'Message is required', trigger: 'blur' },
      { min: 1, max:160, message: 'Message should be between 1 and 160 characters', trigger: 'blur' }
    ]
  },
  maxMessageLength: 160,
  template: {} as TemplateDTO,
  templates: {} as PaginatedResult<TemplateDTO>,
  query: {
    limit: 10,
    page: 1
  } 
});

export default function () {
  const { t } = useI18n()

  const getById = async (
    uid: string,
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getTemplateByIdService({ path: { uid } })
    state.status = "completed";

    if(status === "error"){ 
      ErrorNotification({title: t('something_wrong'), message: message as string})
      await onError?.()
      return
    }
    state.template = data as TemplateDTO 
    await onSuccess?.()
  };

  const get = async (
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getTemplateService({ query: state.query })
    state.status = "completed";

    if(status === "error"){ 
      ErrorNotification({title: t('something_wrong'), message: message as string})
      await onError?.()
      return
    }

    state.templates = data as PaginatedResult<TemplateDTO> 
    await onSuccess?.()
  };

  const create = async (
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = 'pending'
      const payload: CreateTemplateDTO = state.form
      const { data, status, message } = await createTemplateService({ payload })
      state.status = "completed";

      if(status === "error"){ 
        ErrorNotification({title: t('something_wrong'), message: message as string})
        await onError?.()
        return
      }

      state.template = data as TemplateDTO
      await onSuccess?.()
      SuccessNotification({ title: 'Created Successfully', message: 'Template has been created!'})
    });
  };

  const update = async (
    uid: string,
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = 'pending'
      const payload: CreateTemplateDTO = state.form
      const { data, status, message } = await updateTemplateService({ 
        path: { uid }, 
        payload 
      })
      state.status = "completed";

      if(status === "error"){ 
        ErrorNotification({title: t('something_wrong'), message:message as string})
        await onError?.()
        return
      }

      state.template = data as TemplateDTO
      await onSuccess?.()
      SuccessNotification({ title: 'Updated Successfully', message: 'Template has been updated!'})
    });
  }

  const updateStatus = async(
    uid: string,
    status: boolean,
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { status: updateError , message } = await updateTemplateStatusService({
      query: { status }, 
      path: { uid }
    })

    if(updateError === "error"){ 
      ErrorNotification({title: t('something_wrong'), message:message as string})
      await onError?.()
      return
    }

    state.status = "completed";
    await onSuccess?.()
    SuccessNotification({ title: 'Status Updated Successfully!' })
  }

  const deleteById = async(
    uid: string,
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    state.status = "pending";
    const { status, message } = await deleteTemplateByIdService({ path: { uid } })
    state.status = "completed";

    if(status === "error"){ 
      ErrorNotification({title: t('something_wrong'),message: message as string})
      await onError?.()
      return
    }

    await onSuccess?.()
    SuccessNotification({ title: 'Deleted Successfully', message:`The template has been deleted`})
  }

  const reset = () => {
    state.form.name = ''
    state.form.message = ''
    state.form.status = true
  }

  const setFormData = (data: TemplateDTO) => {
    state.form.name = data.name
    state.form.message = data.message
    state.form.status = data.status
  } 

  watch(
    () => state.query, 
    useDebounceFn(async () => await get(), DEFAULT_DEBOUNCE_MS), 
    { deep: true }
  );

  return {
    ...toRefs(state),
    reset,
    create,
    update,
    updateStatus,
    get,
    getById,
    deleteById,
    setFormData
  };
}
