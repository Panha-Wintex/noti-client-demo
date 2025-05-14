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
      minLength: { name: t("profile.min_8_characters"), isValid: false },
      hasUppercase: { name: t("profile.at_least_1_uppercase"), isValid: false },
      hasLowercase: { name: t("profile.at_least_1_lowercase"), isValid: false },
      hasSymbol: { name: t("profile.at_least_1_special_char"), isValid: false },
      hasTwoDigits: { name: t("profile.min_2_numbers"), isValid: false },
      isConfirmed: { name: t("profile.passwords_must_match"), isValid: false },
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
            message: t("validate.old_password_is_required"),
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
    state.passwordRules.hasTwoDigits.isValid =
      (value.match(/\d/g) || []).length >= 2;

    // Also check confirm password match
    const isConfirmed =
      state.form.fields.confirmPassword === value && value !== "";
    state.passwordRules.isConfirmed.isValid = isConfirmed;

    const failed = Object.entries(state.passwordRules).find(
      ([key, rule]) => key !== "isConfirmed" && !rule.isValid
    );

    if (failed) {
      callback(
        new Error(`${t("validate.password_rule_not_met")} ${failed[1].name}`)
      );
    } else {
      callback();
    }
  }

  function validateConfirmPassword(rule: any, value: string, callback: any) {
    const isMatch = value === state.form.fields.newPassword && value !== "";
    state.passwordRules.isConfirmed.isValid = isMatch;

    if (!isMatch) {
      callback(new Error(t("validate.passwords_must_match")));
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
      if (!state.form.fields.oldPassword) {
        errorNotification({
          title: t("notification.requirement"),
          message: t("validate.old_password_is_required"),
        });
        return;
      }

      if (!valid) {
        const failedRule = Object.values(state.passwordRules).find(
          (rule) => !rule.isValid
        );
        if (failedRule) {
          errorNotification({
            title: t("notification.requirement"),
            message: failedRule.name,
          });
        }
        return;
      }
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
        errorNotification({ title: "Something went wrong", message });
        await onError?.();
        return;
      }

      await onSuccess?.();
      successNotification({
        title: t("notification.updated_successfully"),
        message: t("notification.password_reset_success"),
      });
    });
  };

  return {
    ...toRefs(state),
    reset,
  };
}
