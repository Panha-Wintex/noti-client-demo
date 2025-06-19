import { ElNotification, type FormInstance } from "element-plus";
import googleRegisterService from "~/services/auth/google.register.service";
import type { IForm } from "~/types/common/form.common";
import type { Status } from "~/types/common/state.common";
import type { CountryDTO } from "~/types/dto/country/country.dto";
import { useSecureAuthCookie } from "~/helpers/cookies";

interface IGoogleSignUpFields {
  countryUid: string | null;
  phone: string;
  type: "PEOPLE" | "COMPANY";
}

interface State extends Status {
  clientId: string;
  brandKey: string;
  formRef: FormInstance;
  form: IForm<IGoogleSignUpFields>;
}

export default function () {
  const { t } = useI18n();
  const localePath = useLocalePath();
  const state = reactive<State>({
    status: "pending",
    clientId: "",
    brandKey: "",
    formRef: {} as FormInstance,
    form: {
      fields: {
        countryUid: null,
        phone: "",
        type: "PEOPLE",
      },
      rules: {
        phone: [
          {
            required: true,
            message: "Please enter a phone number",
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
        type: [
          { required: true, message: "Please select a type", trigger: "blur" },
        ],
      },
    },
  });

  const signUp = async () => {
    if (!state.formRef) return;
    state.status = "loading";
    await state.formRef.validate(async (valid, fields) => {
      if (!valid) {
        return;
      }

      const { data, message, status } = await googleRegisterService({
        payload: {
          brandKey: state.brandKey,
          clientId: state.clientId,
          country_code_uid: state.form.fields.countryUid as string,
          phone: state.form.fields.phone,
          type: state.form.fields.type,
        },
      });

      if (status === "success") {
        const accessToken = useSecureAuthCookie();
        accessToken.value = data?.accessToken || null;
        navigateTo(localePath(`/home/dashboard`), {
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

  async function resetForm() {
    state.clientId = "";
    state.form.fields = {
      countryUid: null,
      phone: "",
      type: "PEOPLE",
    };
  }

  return {
    ...toRefs(state),
    resetForm,
    signUp,
  };
}
