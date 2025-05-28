import type { Status } from '~/types/common/state.common';
import { errorNotification, successNotification } from '~/helpers/notification';
import type { UploadContactDTO } from '~/types/dto/contact/contact.dto';
import { uploadContactFileService } from '~/services/contact/upload.contact.file.service';

import type { FormInstance, FormRules, UploadUserFile } from "element-plus";
import type {
  ContactGroupDTO,
  CreateContactGroupDTO,
} from "~/types/dto/contact/contact.group.dto";
import { createContactGroupService } from "~/services/contact-group/create.contact.group.service";

interface FormFields {
  name: string;
  countryCodeUid: string;
  document?: UploadUserFile[] | null
  isActive: boolean;
}

interface State extends Status {
  formRef: FormInstance | null;
  form: FormFields;
  formRules: FormRules<FormFields>;
  contactGroup: ContactGroupDTO;
}

interface State extends Status { }

export default function () {
  const { t } = useI18n()

  const state = reactive<State>({
    status: 'pending',

    contactGroup: {} as ContactGroupDTO,

    formRef: null,

    form: {
      name: "",
      countryCodeUid: "",
      document: [],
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
      document: [
        {
          validator: (rule, value, callback) => {
            //@ts-ignore
            state.form.document.length === 0
              ? callback(new Error(t('validate.file_required')))
              : callback();
          },
          trigger: 'change'
        }
      ],
    },
  })

  const create = async (
      onSuccess?: (groupUid: string) => Promise<void> | void,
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

        state.contactGroup = data as ContactGroupDTO
  
        await onSuccess?.(data?.uid as string);
        successNotification({
          title: t("notification.created_successfully"),
          message: t("notification.contact_group_created"),
        });
        
      });
    };
  

  const uploadFile = async (
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    state.status = 'loading'

    const payload: UploadContactDTO = {
      //@ts-ignore
      filePath: state.form.document[0].response.data[0].filePath as string,
    }

    const { message, status } = await uploadContactFileService({
      payload, 
      path: {
        group_uid: state.contactGroup.uid
      }
    })
    state.status = "completed";

    if (status === "error") {
      errorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }

    await onSuccess?.()
    successNotification({ title: t('success'), message: 'Contact uploaded successfully!' })

  }

  return {
    ...toRefs(state),
    create,
    uploadFile
  };
}
