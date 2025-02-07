import Google from '~/components/icons/Google.vue';
import type { FormInstance, FormRules } from 'element-plus';

interface FormFields {
  username: string;
  email: string;
  country: any;
  phone: string;
  password: string;
  confirmPassword: string;
  referralCode: string;
}

interface AuthStates {
  status: "pending" | "loading" | "completed",
  formRef: FormInstance | null,
  form: FormFields,
  formRules: FormRules<FormFields>
}



export default function (){
  const state = reactive<AuthStates>({
    status: "pending",

    formRef: null,

    form: {
      username: '',
      email: '',
      password: '',
      country: null,
      phone: '',
      confirmPassword: '',
      referralCode: ''
    },

    formRules: {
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
    }
  });

  function validateConfirmPassword (rule: any, value: any, callback: any) {
    if (value === '') {
      callback(new Error('Password must be at least 8 characters'))
    } else if (value !== state.form.password) {
      callback(new Error("Password do not match!"))
    } else {
      callback()
    }
  }

  const socialIcons = [Google];

  const signUp = async () => {
    if (!state.formRef) return;
    
    await state.formRef.validate((valid, fields) => {
      if (valid) {
        console.log('submit!', state.form);
      }
    });
  };

  return {
    ...toRefs(state),
    socialIcons,
    signUp,
  };
}
