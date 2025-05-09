import type { FormInstance } from "element-plus";
import { errorNotification, successNotification } from "~/helpers/notification";
import { resetPasswordService } from "~/services/auth/reset.password.service";
import type { IForm } from "~/types/common/form.common";
import type { Status } from "~/types/common/state.common";
import type { CreateResetPasswordDTO } from "~/types/dto/auth/reset.password.dto";

interface FormFields {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

type PasswordRuleKey =
  | "minLength"
  | "hasUppercase"
  | "hasLowercase"
  | "hasSymbol"
  | "hasTwoDigits"
  | "isConfirmed";

interface PasswordRule {
  name: string;
  isValid: boolean;
}

type PasswordRules = Record<PasswordRuleKey, PasswordRule>;

interface State extends Status {
  formRef: FormInstance | null;
  form: IForm<FormFields>;
  passwordRules: PasswordRules;
}

export default function () {
  const { t } = useI18n();

  const state = reactive<State>({
    status: "completed",
    passwordRules: {
      minLength: { name: "Minimum 8 Characters", isValid: false },
      hasUppercase: { name: "At least 1 uppercase letter", isValid: false },
      hasLowercase: { name: "At least 1 lowercase letter", isValid: false },
      hasSymbol: { name: "At least 1 syntax character", isValid: false },
      hasTwoDigits: { name: "Minimum 2 of number", isValid: false },
      isConfirmed: { name: "Password must be the same", isValid: false },
    },
    formRef: null,
    form: {
      fields: {
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      },
      rules: {
        oldPassword: [
          {
            required: true,
            min: 1,
            message: "Old password is required",
            trigger: "blur",
          },
        ],
        newPassword: [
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
      },
    },
  });

  function validateNewPassword(rule: any, value: string, callback: any) {
    state.passwordRules.minLength.isValid = value.length >= 8;
    state.passwordRules.hasUppercase.isValid = /[A-Z]/.test(value);
    state.passwordRules.hasLowercase.isValid = /[a-z]/.test(value);
    state.passwordRules.hasSymbol.isValid = /[^A-Za-z0-9]/.test(value);
    state.passwordRules.hasTwoDigits.isValid = (value.match(/\d/g) || []).length >= 2;

    // Also check confirm password match
    const isConfirmed = state.form.fields.confirmPassword === value && value !== "";
    state.passwordRules.isConfirmed.isValid = isConfirmed;

    const failed = Object.entries(state.passwordRules).find(
      ([key, rule]) => key !== "isConfirmed" && !rule.isValid
    );

    if (failed) {
      callback(new Error(`Password rule not met: ${failed[1].name}`));
    } else {
      callback();
    }
  }

  function validateConfirmPassword(rule: any, value: string, callback: any) {
    const isMatch = value === state.form.fields.newPassword && value !== "";
    state.passwordRules.isConfirmed.isValid = isMatch;

    if (!isMatch) {
      callback(new Error("Passwords do not match"));
    } else {
      callback();
    }
  }

  const reset = async (
    onSuccess?: () => Promise<void>,
    onError?: () => Promise<void>
  ) => {
    if (!state.formRef) return;
  
    await state.formRef.validate(async (valid) => {

      if(!state.form.fields.oldPassword){
        errorNotification({
          title: "Password Requirement",
          message: 'Old password is required',
        });
        return
      }

      if (!valid) {
        const failedRule = Object.values(state.passwordRules).find(rule => !rule.isValid);
        if (failedRule) {
          errorNotification({
            title: "Password Requirement",
            message: failedRule.name,
          });
        }
        return;
      };
      // Check password rule violations (show only the first failed one)
  
      state.status = "pending";
      const payload: CreateResetPasswordDTO = {
        oldPassword: state.form.fields.oldPassword,
        newPassword: state.form.fields.newPassword,
        confirmPassword: state.form.fields.confirmPassword,
      };
  
      const { status, message } = await resetPasswordService({ payload });
      state.status = "completed";
  
      if (status === "error") {
        errorNotification({ title: t("something_wrong"), message });
        await onError?.();
        return;
      }
  
      await onSuccess?.();
      successNotification({
        title: "Updated Successfully",
        message: "Password has been reset!",
      });
    });
  };
  

  return {
    ...toRefs(state),
    reset,
  };
}
