import Google from '~/components/icons/Google.vue';
import type { FormInstance, FormRules } from 'element-plus';
import useAuthGoogleComposable from './use.auth.google.composable';

interface FormFields {
  email: string;
  password: string;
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
      email: '',
      password: '',
    },

    formRules: {
      email: [
        { required: true, min: 1, type: 'email', message: 'Please enter a valid email', trigger: 'blur' }
      ],
      password: [
        { required: true, min: 8, message: 'Password must be at least 8 characters', trigger: 'blur' }
      ]
    }
  });

  const useAuthGoogle = useAuthGoogleComposable()
  const socials = [
    {
      icon: Google,
      handleClick: async() => { await useAuthGoogle.redirectToGoogleSignIn() }
    }
  ];

  const signIn = async () => {
    useRouter().push('/home')
    if (!state.formRef) return;
    
    await state.formRef.validate((valid, fields) => {
      if (valid) {
        console.log('submit!', state.form);
      }
    });
  };

  return {
    ...toRefs(state),
    socials,
    signIn,
  };
}
