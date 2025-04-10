import type { FormInstance, FormRules } from 'element-plus';
import type { Status } from '~/types/common/state.common';
import type { PaginatedResult } from '~/types/dto/pagination.dto';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce';
import { ErrorNotification, SuccessNotification } from '~/helpers/notification';
import type { ContactGroupDTO, ContactGroupQuery, CreateContactGroupDTO } from '~/types/dto/contact/contact.group.dto';
import { getContactGroupService } from '~/services/contact-group/get.contact.group.service';
import { getContactGroupByIdService } from '~/services/contact-group/get.contact.group.by.id.service';
import { createContactGroupService } from '~/services/contact-group/create.contact.group.service';
import { updateContactGroupService } from '~/services/contact-group/update.contact.group.service';
import { updateContactGroupStatusService } from '~/services/contact-group/update.contact.group.status.service';
import { deleteContactGroupByIdService } from '~/services/contact-group/delete.contact.group.service';

interface FormFields {
  name: string
  countryCodeUid: string
  isActive: boolean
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
    name: '',
    countryCodeUid: '',
    isActive: true
  },

  formRules: {
    name: [
      { required: true, min: 1, message: 'Contact group name is required', trigger: 'blur' }
    ],
    countryCodeUid: [
      { required: true, min: 1, message: 'Code is required', trigger: 'blur' }
    ]
  },

  contactGroup: {} as ContactGroupDTO,
  contactGroups: {} as PaginatedResult<ContactGroupDTO>,
  query: {
    limit: 10,
    page: 1
  } as ContactGroupQuery,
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

  const getById = async (
    uid: string,
    onSuccess?: () => Promise<void>, 
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getContactGroupByIdService({ path: { uid } })
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({title: t("something_wrong"), message: message})
      await onError?.()
      return
    }

    state.contactGroup = data as ContactGroupDTO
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
        const payload: CreateContactGroupDTO = {
          name: state.form.name,
          country_code_uid: state.form.countryCodeUid,
          is_enabled: state.form.isActive
        }
        const { data, status, message } = await createContactGroupService({ payload })
        state.status = "completed";
  
        if(status === "error"){ 
          ErrorNotification({title: t('something_wrong'), message: message as string})
          await onError?.()
          return
        }
  
        state.contactGroup = data as ContactGroupDTO
        await onSuccess?.()
        SuccessNotification({ title: 'Created Successfully', message: 'A new contact group has been created!'})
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
        const payload: CreateContactGroupDTO = {
          name: state.form.name,
          country_code_uid: state.form.countryCodeUid,
          is_enabled: state.form.isActive
        }
        const { data, status, message } = await updateContactGroupService({ 
          path: { uid }, 
          payload 
        })
        state.status = "completed";
  
        if(status === "error"){ 
          ErrorNotification({title: t('something_wrong'), message:message as string})
          await onError?.()
          return
        }
  
        state.contactGroup = data as ContactGroupDTO
        await onSuccess?.()
        SuccessNotification({ title: 'Updated Successfully', message: 'Contact group has been updated!'})
      });
    }
  
    const updateStatus = async(
      uid: string,
      status: boolean,
      onSuccess?: () => Promise<void>, 
      onError?: () => Promise<void>
    ) => {
      state.status = 'pending'
      const { status: updateError , message } = await updateContactGroupStatusService({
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
      const { status, message } = await deleteContactGroupByIdService({ path: { uid } })
      state.status = "completed";
  
      if(status === "error"){ 
        ErrorNotification({title: t('something_wrong'),message: message as string})
        await onError?.()
        return
      }
  
      await onSuccess?.()
      SuccessNotification({ title: 'Deleted Successfully', message:`The contact group has been deleted`})
    }

  const reset = () => {
    state.form.name = ''
    state.form.countryCodeUid = ''
    state.form.isActive = true
  }

  const setFormData = (data: ContactGroupDTO) => {
    state.form.name = data.name
    state.form.countryCodeUid = data.country_code_uid
    state.form.isActive = data.is_enabled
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
    getById,
    setFormData,
    create,
    update,
    updateStatus,
    deleteById
  };
}
