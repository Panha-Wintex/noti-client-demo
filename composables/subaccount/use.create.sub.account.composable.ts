import type { Status } from "~/types/common/state.common";
import { createSubAccountService } from "~/services/subaccount/create.sub.acount.service";
import { errorNotification } from "~/helpers/notification";
import type { FormInstance, FormRules } from "element-plus";
import type { IGetSubAccount } from "~/types/dto/subaccount";

interface FormFields {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  phone: string;
  type: "PEOPLE";
  group_name: string;
  country_code_uid: string;
}

interface State extends Status {
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
}

export default function () {
  const { t } = useI18n()
  const passwordRules = ref({
    minLength: { name: t("profile.min_8_characters"), isValid: false },
    hasUppercase: { name: t("profile.at_least_1_uppercase"), isValid: false },
    hasLowercase: { name: t("profile.at_least_1_lowercase"), isValid: false },
    hasSymbol: { name: t("profile.at_least_1_special_char"), isValid: false },
    hasTwoDigits: { name: t("profile.min_2_numbers"), isValid: false },
    isConfirmed: { name: t("profile.passwords_must_match"), isValid: false },
  })

  const state = reactive<State>({
    status: "pending",
    form: {
      email: '',
      password: '',
      confirmPassword: '',
      fullName: '',
      phone: '',
      type: "PEOPLE",
      group_name: '',
      country_code_uid: ''
    },
    formRef: null,
    formRules: {
      email: [{ required: true, min: 1, message: t('validate.email_required'), trigger: 'blur' }],
      password: [
        {
          required: true,
          validator: validateNewPassword,
          trigger: ["blur", "input"],
        },
      ],
      confirmPassword: [
        {
          required: true,
          validator: validateConfirmPassword,
          trigger: ["blur", "input"],
        },
      ],
      fullName: [{ required: true, min: 1, message: t('validate.name_required'), trigger: 'blur' }],
      phone: [
        { required: true, message: t('validate.phone_required'), trigger: 'blur' },
        {
          validator: (rule: any, value: string, callback: any) => {
            if (!value) {
              callback();
              return;
            }

            if (!state.form.country_code_uid) {
              callback(new Error(t("validate.country_code_required")));
            } else {
              callback();
            }
          },
          trigger: ['change']
        }
      ],
      group_name: [{ required: true, min: 1, message: t('validate.contact_group_name_required'), trigger: 'blur' }],
    }
  });

  function validateNewPassword(rule: any, value: string, callback: any) {
    passwordRules.value.minLength.isValid = value.length >= 8;
    passwordRules.value.hasUppercase.isValid = /[A-Z]/.test(value);
    passwordRules.value.hasLowercase.isValid = /[a-z]/.test(value);
    passwordRules.value.hasSymbol.isValid = /[^A-Za-z0-9]/.test(value);
    passwordRules.value.hasTwoDigits.isValid = (value.match(/\d/g) || []).length >= 2;

    // Also check confirm password match
    const isConfirmed = state.form.confirmPassword === value && value !== "";
    passwordRules.value.isConfirmed.isValid = isConfirmed;

    const failed = Object.entries(passwordRules.value).find(
      ([key, rule]) => key !== "isConfirmed" && !rule.isValid
    );

    if (failed) {
      callback(
        new Error(`${failed[1].name}`)
      );
    } else {
      callback();
    }
  }

  function validateConfirmPassword(rule: any, value: string, callback: any) {
    const isMatch = value === state.form.password && value !== "";
    passwordRules.value.isConfirmed.isValid = isMatch;

    if (!isMatch) {
      callback(new Error(t("validate.passwords_must_match")));
    } else {
      callback();
    }
  }

  const create = async (
    onSuccess?: () => Promise<void> | void,
    onError?: () => Promise<void> | void
  ) => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, invalidFields) => {

      if(valid){
        state.status = "loading";
        const { status, message } = await createSubAccountService({
          payload: state.form,
        });
        state.status = "completed";

        if (status === "error") {
          errorNotification({ title: "Something went wrong", message: message });
          await onError?.();
          return;
        }

        await onSuccess?.();
      }
    })
    
  };

  const setForm = (data: IGetSubAccount) => {
    state.form.email = data.sub_account.email;
    state.form.fullName = data.sub_account.fullname;
    state.form.phone = data.sub_account.phone;
    state.form.group_name = data.group_name;
    state.form.country_code_uid = data.sub_account.country_code.uid;
  };

  const resetForm = () => {
    state.form.email = "";
    state.form.password = "";
    state.form.confirmPassword = "";
    state.form.fullName = "";
    state.form.phone = "";
    state.form.type = "PEOPLE";
    state.form.group_name = "";
    state.form.country_code_uid = "";
  };

  return {
    ...toRefs(state),
    create,
    resetForm,
    setForm
  };
}
