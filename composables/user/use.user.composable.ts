import type { FormInstance, FormRules, UploadUserFile } from "element-plus";
import { ErrorNotification, SuccessNotification } from "~/helpers/notification";
import { getUserService } from "~/services/user/get.user.service";
import { updateUserService } from "~/services/user/update.user.service";
import type { Member } from "~/types/common/member.common";
import type { Status } from "~/types/common/state.common";
import type { CountryDTO } from "~/types/dto/country/country.dto";
import type { UpdateUserDTO, UserDTO } from "~/types/dto/user/user.dto";

interface FormFields {
  email: string;
  fullname: string;
  country: CountryDTO;
  phone: string;
  type: Member;
  document?: UploadUserFile[] | null;
}

interface State extends Status {
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
  user: UserDTO
}

const state = reactive<State>({
  status: "pending",
  formRef: null,
  form: {
    email: '',
    fullname: '',
    country: {} as CountryDTO,
    phone: '',
    type: 'PEOPLE',
    document: []
  },
  formRules: {
    email: [
      { required: true, min: 1, message: 'Email is required', trigger: 'blur' }
    ],
    fullname: [
      { required: true, min: 1, message: 'Fullname is required', trigger: 'blur' }
    ],
    phone: [
      { required: true, min: 1, message: 'Phone is required', trigger: 'blur' }
    ],
    type: [
      { required: true, min: 1, message: 'Member type is required', trigger: 'blur' }
    ],
  },
  user: {} as UserDTO,
});

export default function () {
  const { t } = useI18n()

  const get = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    state.status = 'pending'
    const { data, status, message } = await getUserService()
    state.status = "completed";

    if (status === "error") {
      ErrorNotification({ title: t('something_wrong'), message: message as string })
      await onError?.()
      return
    }
    
    state.user = data as UserDTO

    if(data){
      state.form.email = data.email
      state.form.fullname = data.fullname
      state.form.phone = data.phone
      state.form.type = data.type as Member
    }
    
    await onSuccess?.()
  }

  const update = async (
      onSuccess?: () => Promise<void>, 
      onError?: () => Promise<void>
    ) => {
      
      if (!state.formRef) return;
  
      await state.formRef.validate(async (valid, fields) => {
        if (!valid) return;
  
        state.status = 'pending'
        const payload: UpdateUserDTO = {
          email: state.form.email,
          fullname: state.form.fullname,
          country_code_uid: state.form.country.uid,
          phone: state.form.phone,
          type: state.form.type,
        }
  
        if (state.form.document && state.form.document.length > 0) {
          //@ts-ignore
          payload.avatar = state.form.document[0].response.data[0].filePath as string
        }

        const { data, status, message } = await updateUserService({ payload })
        state.status = "completed";
  
        if (status === "error") {
          ErrorNotification({title: t("something_wrong"), message: message})
          await onError?.()
          return
        }
  
        state.user = data as UserDTO
        await onSuccess?.()
        SuccessNotification({ title: 'Updated Successfully', message: 'Profile has been updated!'})
      });
    }

  return {
    ...toRefs(state),
    get,
    update
  };
}