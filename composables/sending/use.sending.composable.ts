import type { FormInstance, FormRules, UploadUserFile } from "element-plus";
import { createSenderService } from "~/services/sending/create.sender.service";
import type { Status } from "~/types/common/state.common";
import type {
  CreateSenderDTO,
  SenderCategory,
  SenderDTO,
  SenderQuery,
} from "~/types/dto/sending/sender.dto";
import type { PaginatedResult } from "~/types/dto/pagination.dto";
import { getSenderService } from "~/services/sending/get.sender.service";
import { getSenderByIdService } from "~/services/sending/get.sender.by.id.service";
import { updateSenderService } from "~/services/sending/update.sender.service";
import { deleteSenderByIdService } from "~/services/sending/delete.sender.by.id.service";
import { errorNotification, successNotification } from "~/helpers/notification";

interface FormFields {
  sender: string;
  company: string;
  category: SenderCategory;
  document?: UploadUserFile[] | null;
  companyLink?: string | null;
  example: string | null;
  enabledUrl: boolean;
  documentUrl?: string | null;
  documentPath?: string | null;
}

interface State extends Status {
  formRef: FormInstance | null;
  form: FormFields;
  formRules: FormRules<FormFields>;
  sender: SenderDTO;
  query: SenderQuery;
  senders: PaginatedResult<SenderDTO>;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "loading",

    formRef: null,

    form: {
      sender: "",
      company: "",
      category: "MKT",
      document: [],
      companyLink: null,
      example: null,
      enabledUrl: false,
      documentUrl: null,
      documentPath: null,
    },

    formRules: {
      sender: [
        {
          required: true,
          min: 1,
          message: t("validate.sender_required"),
          trigger: "blur",
        },
      ],
      company: [
        {
          required: true,
          min: 1,
          message: t("validate.company_name_is_required"),
          trigger: "blur",
        },
      ],
      category: [
        {
          required: true,
          min: 1,
          message: t("validate.category_required"),
          trigger: "blur",
        },
      ],
      document: [
        {
          validator: (rule, value, callback) => {
            !state.form.enabledUrl &&
            value.length === 0 &&
            !state.form.documentUrl
              ? callback(new Error("Document is required"))
              : callback();
          },
          trigger: "blur",
        },
      ],
      companyLink: [
        {
          validator: (rule, value, callback) => {
            state.form.enabledUrl && !value
              ? callback(new Error(t("validate.company_link_required")))
              : callback();
          },
          trigger: "blur",
        },
      ],
      example: [
        {
          required: true,
          min: 1,
          message: t("validate.example_required"),
          trigger: "blur",
        },
      ]
    },
    sender: {} as SenderDTO,
    senders: {} as PaginatedResult<SenderDTO>,
    query: {
      limit: 10,
      page: 1,
    } as SenderQuery,
  });

  const getById = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getSenderByIdService({
      path: { uid },
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.sender = data as SenderDTO;
    await onSuccess?.();
  };

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await getSenderService({
      query: state.query,
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    state.senders = data as PaginatedResult<SenderDTO>;
    await onSuccess?.();
  };

  const create = async (
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) {
        return;
      }

      state.status = "loading";
      const payload: CreateSenderDTO = {
        sender_id: state.form.sender,
        company_name: state.form.company,
        category: state.form.category,
        text_snippet: state.form.example,
      };

      if (state.form.document && state.form.document.length > 0) {
        //@ts-ignore
        payload.document = state.form.document[0].response.data[0]
          .filePath as string;
      }

      if (state.form.companyLink) {
        payload.url_link_text = state.form.companyLink as string;
      }

      const { data, status, message } = await createSenderService({ payload });
      state.status = "completed";

      if (status === "error") {
        errorNotification({ title: "Something went wrong", message: message });
        await onError?.();
        return;
      }

      state.sender = data as SenderDTO;
      await onSuccess?.();
      successNotification({
        title: t("notification.created_successfully"),
        message: t("notification.sender_created"),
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
      const payload: CreateSenderDTO = {
        sender_id: state.form.sender,
        company_name: state.form.company,
        category: state.form.category,
        text_snippet: state.form.example,
        document: state.form.documentPath,
        url_link_text: null,
      };

      if (state.form.document && state.form.document.length > 0) {
        //@ts-ignore
        payload.document = state.form.document[0].response.data[0]
          .filePath as string;
      }

      if (state.form.companyLink) {
        payload.url_link_text = state.form.companyLink as string;
      }

      const { data, status, message } = await updateSenderService({
        path: { uid },
        payload,
      });
      state.status = "completed";

      if (status === "error") {
        errorNotification({ title: "Something went wrong", message: message });
        await onError?.();
        return;
      }

      state.sender = data as SenderDTO;
      await onSuccess?.();
      successNotification({
        title: t("notification.updated_successfully"),
        message: t("notification.sender_updated"),
      });
    });
  };

  const deleteById = async (
    uid: string,
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = "loading";
    const { data, status, message } = await deleteSenderByIdService({
      path: { uid },
    });
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: "Something went wrong", message: message });
      await onError?.();
      return;
    }

    await onSuccess?.();
    successNotification({
      title: t("deleted_successfully"),
      message: `${data?.sender_id} has been deleted`,
    });
  };

  const reset = () => {
    state.form.sender = "";
    state.form.company = "";
    state.form.category = "MKT";
    state.form.document = [];
    state.form.companyLink = null;
    state.form.example = null;
    state.form.documentUrl = null;
    state.form.documentPath = null;
  };

  const setForm = (data: SenderDTO) => {
    state.form.sender = data.sender_id;
    state.form.company = data.company_name;
    state.form.category = data.category as SenderCategory;
    state.form.companyLink = data.url_link_text;
    state.form.example = data.text_snippet;
    state.form.documentPath = data.document_path;
    state.form.documentUrl = data.document;
  };

  return {
    ...toRefs(state),
    reset,
    create,
    update,
    getById,
    get,
    deleteById,
    setForm,
  };
}
