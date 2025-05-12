import { PASSWORD_RULES } from "~/utils/constants/password.constant";

export function validateNewPassword(rule: any, value: string, callback: any) {
  const { $i18n } = useNuxtApp();
  const { t } = $i18n;

  if (!value) {
    return callback(new Error(t(PASSWORD_RULES.minLength)));
  }

  if (value.length < 8) {
    return callback(new Error(t(PASSWORD_RULES.minLength)));
  }

  if (!/[A-Z]/.test(value)) {
    return callback(new Error(t(PASSWORD_RULES.hasUppercase)));
  }

  if (!/[a-z]/.test(value)) {
    return callback(new Error(t(PASSWORD_RULES.hasLowercase)));
  }

  if (!/[^A-Za-z0-9]/.test(value)) {
    return callback(new Error(t(PASSWORD_RULES.hasSymbol)));
  }

  if ((value.match(/\d/g) || []).length < 2) {
    return callback(new Error(t(PASSWORD_RULES.hasTwoDigits)));
  }

  callback(); // Validation passed
}

export function validateConfirmPassword(rule: any, value: string, callback: any, newPassword: string) {
  const { $i18n } = useNuxtApp();
  const { t } = $i18n;
  
  if (value !== newPassword) {
    return callback(new Error(t(PASSWORD_RULES.isConfirmed)));
  }

  callback(); // Validation passed
}