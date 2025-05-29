import Google from "~/components/icons/Google.vue";
import type { FormInstance, FormRules } from "element-plus";
import useAuthGoogleComposable from "./use.auth.google.composable";
import { signInService } from "~/services/auth/signin.service";
import type { Status } from "~/types/common/state.common";
import type { CreateSignInDTO } from "~/types/dto/auth/signin.dto";
import { useSecureAuthCookie } from "~/helpers/cookies";

interface FormFields {
  email: string;
  password: string;
}

interface State extends Status {
  brand_key: string;
  formRef: FormInstance | null;
  form: FormFields;
  formRules: FormRules<FormFields>;
}

export default function () {
  const { t } = useI18n();
  const state = reactive<State>({
    status: "pending",

    brand_key: "" as string,

    formRef: null,

    form: {
      email: "",
      password: "",
    },

    formRules: {
      email: [
        {
          required: true,
          min: 1,
          type: "email",
          message: t("validate.email_required"),
          trigger: "blur",
        },
      ],
      password: [
        {
          required: true,
          min: 8,
          message: t("validate.password_min_length"),
          trigger: "blur",
        },
      ],
    },
  });

  const useAuthGoogle = useAuthGoogleComposable();
  const socials = [
    {
      icon: Google,
      handleClick: async () => {
        await useAuthGoogle.redirectToGoogleSignIn();
      },
    },
  ];

  const signIn = async () => {
    if (!state.formRef) return;

    await state.formRef.validate(async (valid, fields) => {
      if (!valid) {
        return;
      }

      const payload: CreateSignInDTO = {
        username: state.form.email,
        password: state.form.password,
        brand_key: state.brand_key,
      };
      const localePath = useLocalePath();
      const { data, status, message } = await signInService({ payload });

      if (status === "success") {
        const accessToken = useSecureAuthCookie();
        accessToken.value = data?.access_token || null;
        await navigateTo(localePath(`/home/dashboard`), {
          external: true,
        });
      } else if (status === "error") {
        ElNotification({
          title: "Something went wrong",
          message: message,
          type: "error",
        });
      }
      state.status = "completed";
    });
  };

  return {
    ...toRefs(state),
    socials,
    signIn,
  };
}
