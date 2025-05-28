import type { FormInstance, FormRules, UploadRawFile, UploadUserFile } from "element-plus";
import type { Status } from "~/types/common/state.common";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import { errorNotification, successNotification } from "~/helpers/notification";
import type {
  ContactGroupDTO,
  ContactGroupQuery,
  CreateContactGroupDTO,
} from "~/types/dto/contact/contact.group.dto";
import { getContactGroupService } from "~/services/contact-group/get.contact.group.service";
import { getContactGroupByIdService } from "~/services/contact-group/get.contact.group.by.id.service";
import { createContactGroupService } from "~/services/contact-group/create.contact.group.service";
import { updateContactGroupService } from "~/services/contact-group/update.contact.group.service";
import { updateContactGroupStatusService } from "~/services/contact-group/update.contact.group.status.service";
import { deleteContactGroupByIdService } from "~/services/contact-group/delete.contact.group.service";
interface FormFields {
  name: string;
  countryCodeUid: string;
  isActive: boolean;
}

interface State extends Status {
  formRef: FormInstance | null;
  form: FormFields;
  formRules: FormRules<FormFields>;
  contactGroup: ContactGroupDTO;
  query: ContactGroupQuery;
  contactGroups: PaginatedResult<ContactGroupDTO>;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",

    formRef: null,

    form: {
      name: "",
      countryCodeUid: "",
      isActive: true,
    },

    formRules: {
      name: [
        {
          required: true,
          min: 1,
          message: t("validate.contact_group_name_required"),
          trigger: "blur",
        },
      ],
      countryCodeUid: [
        {
          required: true,
          min: 1,
          message: t("validate.code_required"),
          trigger: "blur",
        },
      ],
    },

    contactGroup: {} as ContactGroupDTO,
    contactGroups: {} as PaginatedResult<ContactGroupDTO>,
    query: {
      limit: 10,
      page: 1,
    } as ContactGroupQuery,
  });

  const get = async (
    onSuccess: Function = () => {},
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getContactGroupService({
      query: state.query,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.contactGroups = data as PaginatedResult<ContactGroupDTO>;
    await onSuccess(state.contactGroups.items);
  };

  const getById = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getContactGroupByIdService({
      path: { uid },
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.contactGroup = data as ContactGroupDTO;
    await onSuccess?.();
  };

  const create = async (
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = "loading";
      const payload: CreateContactGroupDTO = {
        name: state.form.name,
        country_code_uid: state.form.countryCodeUid,
        is_enabled: state.form.isActive,
      };
      const { data, status, message } = await createContactGroupService({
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

      state.contactGroup = data as ContactGroupDTO;

      await onSuccess?.();
      successNotification({
        title: t("notification.created_successfully"),
        message: t("notification.contact_group_created"),
      });
    });
  };

  const update = async (
    uid: string,
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = "loading";
      const payload: CreateContactGroupDTO = {
        name: state.form.name,
        country_code_uid: state.form.countryCodeUid,
        is_enabled: state.form.isActive,
      };
      const { data, status, message } = await updateContactGroupService({
        path: { uid },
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

      state.contactGroup = data as ContactGroupDTO;
      await onSuccess?.();
      successNotification({
        title: t("notification.updated_successfully"),
        message: t("notification.contact_group_updated"),
      });
    });
  };

  const updateStatus = async (
    uid: string,
    status: boolean,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { status: updateError, message } =
      await updateContactGroupStatusService({
        query: { status },
        path: { uid },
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
    state.status = "loading";
    const { status, message } = await deleteContactGroupByIdService({
      path: { uid },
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
      message: t("notification.contact_group_deleted"),
    });
  };

  const reset = () => {
    state.form.name = "";
    state.form.countryCodeUid = "";
    state.form.isActive = true;
  };

  const setForm = (data: ContactGroupDTO) => {
    state.form.name = data.name;
    state.form.countryCodeUid = data.country_code_uid;
    state.form.isActive = data.is_enabled;
  };

  return {
    ...toRefs(state),
    reset,
    get,
    getById,
    setForm,
    create,
    update,
    updateStatus,
    deleteById,
  };
}
