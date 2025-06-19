import Google from "~/components/icons/Google.vue";
import type { FormInstance } from "element-plus";
import { signUpService } from "~/services/auth/signup.service";
import type { IForm } from "~/types/common/form.common";
import type { Status } from "~/types/common/state.common";
import type { CreateSignUpDTO } from "~/types/dto/auth/signup.dto";
import { signInService } from "~/services/auth/signin.service";
import {
  validateConfirmPassword,
  validateNewPassword,
} from "~/helpers/el.form.validator";
import { useSecureAuthCookie } from "~/helpers/cookies";

interface FormFields {
  username: string;
  email: string;
  countryUid: string;
  phone: string;
  password: string;
  confirmPassword: string;
  type: string;
  referralCode: string;
}

interface State extends Status {
  formRef: FormInstance | null;
  form: IForm<FormFields>;
  brand_key: string;
}

export default function () {
  const socialIcons = [Google];
  const { t } = useI18n();

  const state = reactive<State>({
    status: "pending",

    brand_key: "",

    formRef: null,

    form: {
      fields: {
        username: "",
        email: "",
        password: "",
        countryUid: "",
        phone: "",
        confirmPassword: "",
        type: "",
        referralCode: "",
      },

      rules: {
        username: [
          {
            required: true,
            message: t("validate.username_required"),
            trigger: "blur",
          },
        ],
        email: [
          {
            required: true,
            type: "email",
            message: t("validate.email_required"),
            trigger: "blur",
          },
        ],
        phone: [
          {
            required: true,
            message: t("validate.phone_required"),
            trigger: "blur",
          },
          {
          validator: (rule: any, value: string, callback: any) => {
            if (!state.form.fields.countryUid) {
              callback(new Error(t("Country code is required")));
            } else {
              callback();
            }
          },
          trigger: ['change']
        }
        ],
        confirmPassword: [
          {
            validator: (rule, value, callback): void =>
              validateConfirmPassword(
                rule,
                value,
                callback,
                state.form.fields.password
              ),
            trigger: "blur",
          },
        ],
        password: [{ validator: validateNewPassword, trigger: "blur" }],
        type: [
          {
            required: true,
            message: t("validate.type_required"),
            trigger: "blur",
          },
        ],
      },
    },
  });

  const signUp = async () => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) {
        return;
      }

      state.status = "loading";

      const payload: CreateSignUpDTO = {
        brandKey: state.brand_key,
        email: state.form.fields.email,
        password: state.form.fields.password,
        confirmPassword: state.form.fields.confirmPassword,
        country_code_uid: state.form.fields.countryUid,
        fullName: state.form.fields.username,
        phone: state.form.fields.phone,
        type: state.form.fields.type,
      };

      const { message: SignUpMessage, status: SignUpStatus } =
        await signUpService({ payload });

      if (SignUpStatus === "error") {
        ElNotification({
          title: "Something went wrong",
          message: SignUpMessage,
          type: "error",
        });
        return;
      }

      const signInPayload = {
        brand_key: state.brand_key,
        username: state.form.fields.email,
        password: state.form.fields.password,
      };

      const {
        data: SignInData,
        message: SignInMessage,
        status: SignInStatus,
      } = await signInService({ payload: signInPayload });
      state.status = "completed";

      if (SignInStatus === "error") {
        ElNotification({
          title: "Something went wrong",
          message: SignInMessage,
          type: "error",
        });
        return;
      }

      if (SignInStatus === "success" && SignInData?.access_token) {
        const accessToken = useSecureAuthCookie();
        const localePath = useLocalePath();
        accessToken.value = SignInData?.access_token;
        await navigateTo(localePath(`/home/dashboard`), {
          external: true,
        });
      }
    });
  };

  return {
    ...toRefs(state),
    socialIcons,
    signUp,
  };
}
