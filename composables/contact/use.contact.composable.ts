import type { FormInstance, FormRules } from "element-plus";
import type { Status } from "~/types/common/state.common";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import { useDebounceFn } from "@vueuse/core";
import { DEFAULT_DEBOUNCE_MS } from "~/utils/constants/debounce.constant";
import { errorNotification, successNotification } from "~/helpers/notification";
import type {
  ContactDTO,
  ContactQuery,
  CreateContactDTO,
} from "~/types/dto/contact/contact.dto";
import { getContactService } from "~/services/contact/get.contact.service";
import { createContactService } from "~/services/contact/create.contact.service";
import { updateContactService } from "~/services/contact/update.contact.service";
import { updateContactStatusService } from "~/services/contact/update.contact.status.service";
import { deleteContactByIdService } from "~/services/contact/delete.contact.service";

interface FormFields {
  phone: string;
  isActive: boolean;
}

interface State extends Status {
  groupUid: string;
  formRef: FormInstance | null;
  form: FormFields;
  formRules: FormRules<FormFields>;
  contact: ContactDTO;
  query: ContactQuery;
  contacts: PaginatedResult<ContactDTO>;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",

    groupUid: "",

    formRef: null,

    form: {
      phone: "",
      isActive: true,
    },

    formRules: {
      phone: [
        {
          required: true,
          min: 8,
          message: t("notification.invalid_phone_number"),
          trigger: "blur",
        },
      ],
    },

    contact: {} as ContactDTO,
    contacts: {} as PaginatedResult<ContactDTO>,
    query: {
      limit: 10,
      page: 1,
    } as ContactQuery,
  });

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    if (!state.groupUid) {
      errorNotification({
        title: "Something went wrong",
        message: t("notification.group_uid_not_found"),
      });
      return;
    }

    state.status = "pending";
    const { data, status, message } = await getContactService({
      path: { group_uid: state.groupUid },
      query: state.query,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.contacts = data as PaginatedResult<ContactDTO>;
    await onSuccess?.();
  };

  const create = async (
    groupUid: string,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    if (!groupUid) {
      errorNotification({
        title: "Something went wrong",
        message: t("notification.group_uid_not_found"),
      });
      return;
    }

    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = "pending";
      const payload: CreateContactDTO = {
        phone: state.form.phone,
        is_enabled: state.form.isActive,
      };
      const { data, status, message } = await createContactService({
        path: { group_uid: groupUid },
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

      state.contact = data as ContactDTO;
      await onSuccess?.();
      successNotification({
        title: t("notification.created_successfully"),
        message: t("notification.created_contact_message"),
      });
    });
  };

  const update = async (
    uid: string,
    groupUid: string,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    if (!groupUid) {
      errorNotification({
        title: "Something went wrong",
        message: t("notification.group_uid_not_found"),
      });
      return;
    }

    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = "pending";
      const payload: CreateContactDTO = {
        phone: state.form.phone,
        is_enabled: state.form.isActive,
      };
      const { data, status, message } = await updateContactService({
        path: {
          group_uid: groupUid,
          uid,
        },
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

      state.contact = data as ContactDTO;
      await onSuccess?.();
      successNotification({
        title: t("notification.updated_successfully"),
        message: t("notification.updated_contact_message"),
      });
    });
  };

  const updateStatus = async (
    uid: string,
    status: boolean,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "pending";

    const { status: updateError, message } = await updateContactStatusService({
      query: { status },
      path: { group_uid: state.groupUid, uid },
    });

    if (updateError === "error") {
      errorNotification({
        title: t("something_wrong"),
        message: message as string,
      });
      await onError?.();
      return;
    }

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
    state.status = "pending";
    const { status, message } = await deleteContactByIdService({
      path: { group_uid: state.groupUid, uid },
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

    await onSuccess?.();
    successNotification({
      title: t("notification.deleted_successfully"),
      message: t("notification.deleted_contact_message"),
    });
  };

  const reset = () => {
    state.form.phone = "";
    state.form.isActive = true;
  };

  const setForm = (data: ContactDTO) => {
    state.contact = data;
    state.form.phone = data.phone;
    state.form.isActive = data.is_enabled;
  };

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
    deleteById,
  };
}
