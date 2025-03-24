import type { FormInstance, FormRules } from "element-plus";
import { ErrorNotification, SuccessNotification } from "~/helpers/notification";
import { resetPasswordService } from "~/services/auth/reset.password.service";
import type { IForm } from "~/types/common/form.common";
import type { Status } from "~/types/common/state.common";
import type { CreateResetPasswordDTO } from "~/types/dto/auth/reset.password.dto";

interface FormFields {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}

interface State extends Status {
  formRef: FormInstance | null,
  form: IForm<FormFields>,
}

const state = reactive<State>({
  status: "completed",
  formRef: null,
  form: {
    fields: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    },
    rules: {
      oldPassword: [
        { required: true, min: 8, message: 'Password must be at least 8 characters', trigger: 'blur' }
      ],
      confirmPassword: [
        { validator: validateConfirmPassword, trigger: 'blur' }
      ],
      newPassword: [
        { required: true, min: 8, message: 'Password must be at least 8 characters', trigger: 'blur' }
      ],
    }
  },
});

function validateConfirmPassword (rule: any, value: any, callback: any) {
  if (value === '') {
    callback(new Error('Password must be at least 8 characters'))
  } else if (value !== state.form.fields.newPassword) {
    callback(new Error("Password do not match!"))
  } else {
    callback()
  }
}

export default function () {
  const { t } = useI18n()

  const reset = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {

    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) return;

      state.status = 'pending'
      const payload: CreateResetPasswordDTO = {
        oldPassword: state.form.fields.oldPassword,
        newPassword: state.form.fields.newPassword,
        confirmPassword: state.form.fields.confirmPassword
      }

      const { status, message } = await resetPasswordService({ payload })
      state.status = "completed";

      if (status === "error") {
        ErrorNotification({ title: t("something_wrong"), message: message })
        await onError?.()
        return
      }

      await onSuccess?.()
      SuccessNotification({ title: 'Updated Successfully', message: 'Sender has been updated!' })
    });
  }

  return {
    ...toRefs(state),
    reset
  };
}