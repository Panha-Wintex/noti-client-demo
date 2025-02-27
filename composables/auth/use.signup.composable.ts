import Google from '~/components/icons/Google.vue';
import type { FormInstance } from 'element-plus';
import { signUpService } from '~/services/auth/signup.service';
import type { IForm } from '~/types/common/form.common';
import type { Status } from '~/types/common/state.common';
import type { CreateSignUpDTO } from '~/types/dto/auth/signup.dto';
import type { CountryDTO } from '~/types/dto/country/country.dto';

interface FormFields {
  username: string;
  email: string;
  country: CountryDTO;
  phone: string;
  password: string;
  confirmPassword: string;
  type: string;
  referralCode: string;
}

interface State extends Status {
  formRef: FormInstance | null,
  form: IForm<FormFields>
}

export default function (){
  const socialIcons = [Google];
  const { config } = useConfigStore()
  const { t } = useI18n()

  const state = reactive<State>({
    status: "pending",

    formRef: null,

    form: {
      fields: {
        username: '',
        email: '',
        password: '',
        country: {} as CountryDTO,
        phone: '',
        confirmPassword: '',
        type: '',
        referralCode: ''
      },

      rules: {
        username: [
          { required: true, message: 'Please enter a username', trigger: 'blur' }
        ],
        email: [
          { required: true, type: 'email', message: 'Please enter a valid email', trigger: 'blur' }
        ],
        phone: [
          { required: true, message: 'Please enter a phone number', trigger: 'blur' }
        ],
        confirmPassword: [
          { validator: validateConfirmPassword, trigger: 'blur' }
        ],
        password: [
          { required: true, min: 8, message: 'Password must be at least 8 characters', trigger: 'blur' }
        ],
        type: [
          { required: true,  message: 'Please select a type', trigger: 'blur' }
        ]
      }
    },
  });

  function validateConfirmPassword (rule: any, value: any, callback: any) {
    if (value === '') {
      callback(new Error('Password must be at least 8 characters'))
    } else if (value !== state.form.fields.password) {
      callback(new Error("Password do not match!"))
    } else {
      callback()
    }
  }

  const signUp = async () => {
    if (!state.formRef) return;
    
    await state.formRef.validate(async(valid, fields) => {
      if (!valid) {
        console.log('submit!', state.form.fields);
        return
      }
      const payload: CreateSignUpDTO = {
        brandKey: config.brand_key,
        email: state.form.fields.email,
        password: state.form.fields.password,
        confirmPassword: state.form.fields.confirmPassword,
        country_code_uid: state.form.fields.country.uid,
        fullName: state.form.fields.username,
        phone: state.form.fields.phone,
        type: state.form.fields.type
      }
      const { data, message, status } = await signUpService({payload})

      if (status === "success" && data?.accessToken) {
        navigateTo(`/`, {
          external: true,
        });
      } else if (status === "error"){
        ElNotification({
          title: t("something_wrong"),
          message: message,
          type: "error",
        });
      }
        
  
      state.status = "completed";
    });
  };

  return {
    ...toRefs(state),
    socialIcons,
    signUp,
  };
}
