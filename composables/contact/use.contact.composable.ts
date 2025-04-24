import type { FormInstance, FormRules } from 'element-plus';
import type { Status } from '~/types/common/state.common';
import type { PaginatedResult } from '~/types/dto/pagination.dto';
import { useDebounceFn } from '@vueuse/core';
import { DEFAULT_DEBOUNCE_MS } from '~/utils/constants/debounce.constant';
import { ErrorNotification, SuccessNotification } from '~/helpers/notification';
import type { ContactDTO, ContactQuery, CreateContactDTO } from '~/types/dto/contact/contact.dto';
import { getContactService } from '~/services/contact/get.contact.service';
import { createContactService } from '~/services/contact/create.contact.service';
import { updateContactService } from '~/services/contact/update.contact.service';
import { updateContactStatusService } from '~/services/contact/update.contact.status.service';
import { deleteContactByIdService } from '~/services/contact/delete.contact.service';

interface FormFields {
  phone: string
  isActive: boolean
}

interface State extends Status {
  groupUid: string
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
  contact: ContactDTO
  query: ContactQuery
  contacts: PaginatedResult<ContactDTO>
}

export default function () {
  const { t } = useI18n()

  const state = reactive<State>({
    status: "pending",
  
    groupUid: '',
  
    formRef: null,
  
    form: {
      phone: '',
      isActive: true
    },
  
    formRules: {
      phone: [
        { required: true, min: 8, message: 'Invalid phone number', trigger: 'blur' }
      ]
    },
  
    contact: {} as ContactDTO,
    contacts: {} as PaginatedResult<ContactDTO>,
    query: {
      limit: 10,
      page: 1
    } as ContactQuery,
  });

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {

    if (!state.groupUid) {
      ErrorNotification({ title: t("something_wrong"), message: 'Group uid not found!' })
      return
    }

    state.status = 'pending'
    const { data, status, message } = await getContactService({
      path: { group_uid: state.groupUid },
      query: state.query
    })
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({ title: t("something_wrong"), message: message })
      await onError?.()
      return
    }

    state.contacts = data as PaginatedResult<ContactDTO>
    await onSuccess?.()
  };

  const create = async (
    groupUid: string,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {

    if (!groupUid) {
      ErrorNotification({ title: t("something_wrong"), message: 'Group uid not found!' })
      return
    }

    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = 'pending'
      const payload: CreateContactDTO = {
        phone: state.form.phone,
        is_enabled: state.form.isActive
      }
      const { data, status, message } = await createContactService({ 
        path: { group_uid: groupUid },
        payload 
      })

      state.status = "completed";

      if (status === "error") {
        ErrorNotification({ title: t('something_wrong'), message: message as string })
        await onError?.()
        return
      }

      state.contact = data as ContactDTO
      await onSuccess?.()
      SuccessNotification({ title: 'Created Successfully', message: 'A new contact has been created!' })
    });
  };

  const update = async (
    uid: string,
    groupUid: string,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {

    if (!groupUid) {
      ErrorNotification({ title: t("something_wrong"), message: 'Group uid not found!' })
      return
    }

    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = 'pending'
      const payload: CreateContactDTO = {
        phone: state.form.phone,
        is_enabled: state.form.isActive
      }
      const { data, status, message } = await updateContactService({
        path: { 
          group_uid: groupUid, 
          uid
        },
        payload
      })

      state.status = "completed";

      if (status === "error") {
        ErrorNotification({ title: t('something_wrong'), message: message as string })
        await onError?.()
        return
      }

      state.contact = data as ContactDTO
      await onSuccess?.()
      SuccessNotification({ title: 'Updated Successfully', message: 'Contact has been updated!' })
    });
  }

  const updateStatus = async (
    uid: string,
    status: boolean,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'

    const { status: updateError, message } = await updateContactStatusService({
      query: { status },
      path: { group_uid: state.groupUid, uid}
    })

    if (updateError === "error") {
      ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }

    state.status = "completed";
    await onSuccess?.()
    SuccessNotification({ title: 'Status Updated Successfully!' })
  }

  const deleteById = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "pending";
    const { status, message } = await deleteContactByIdService({ 
      path: {  group_uid: state.groupUid, uid } 
    })
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }

    await onSuccess?.()
    SuccessNotification({ title: 'Deleted Successfully', message: `The contact has been deleted` })
  }

  const reset = () => {
    state.form.phone = ''
    state.form.isActive = true
  }

  const setForm = (data: ContactDTO) => {
    state.contact = data
    state.form.phone = data.phone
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
    setForm,
    create,
    update,
    updateStatus,
    deleteById
  };
}
