import { ElNotification, type FormInstance } from "element-plus";
import googleRegisterService from "~/services/auth/google.register.service";
import type { Form } from "~/types/common/form-rule";

interface IGoolgeSignUpFields {
  phone: string
  type: 'PEOPLE' | 'COMPANY'
}

interface State {
  status: "pending" | "loading" | "completed",
  clientId: string
  brandKey: string
  formRef: FormInstance
  form: Form<IGoolgeSignUpFields>
}

export default function () {
  const { t } = useI18n();
  const state = reactive<State>({
    status: "pending",
    clientId: '',
    brandKey: '',
    formRef: {} as FormInstance,
    form: {
      fields: {
        phone: '',
        type: 'PEOPLE'
      },

      rules: {
        phone: [
          { required: true, message: 'Please enter a phone number', trigger: 'blur' }
        ],
        type: [
          { required: true, message: 'Please select a type', trigger: 'blur' }
        ]
      }
    }
  });

  const signUp = async () => {
    if (!state.formRef) return;
    state.status = "loading";
    await state.formRef.validate(async (valid, fields) => {
      if (!valid) {
        return
      }

      console.log('submit!', state.form);
      const { data, message, status } = await googleRegisterService({
        payload: {
          brandKey: state.brandKey,
          clientId: state.clientId,
          phone: state.form.fields.phone,
          type: state.form.fields.type
        },
      });

      if (status === "success") {
        const accessToken = useCookie("$auth");
        accessToken.value = data?.accessToken;
        navigateTo(`/home`, {
           external: true,
        });
      } else if (status === "error")
        ElNotification({
          title: t("something_wrong"),
          message: message,
          type: "error",
        });

      state.status = "completed";
    });





  };

  async function resetForm() {
    state.clientId = ''
    state.form.fields = {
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
