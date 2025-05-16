import { useWebConfigComposable } from "../web-config/use.web.config.composable";

export default function () {
  const redirectToGoogleSignIn = async () => {
    const localePath = useLocalePath();
    const runtimeConfig = useRuntimeConfig()
    const origin = useCookie("origin");
    const { config } = await useWebConfigComposable()

    await navigateTo(
      localePath(`${runtimeConfig.public.api}/auth/google?state={"redirectUrl":"${origin.value}","brandKey":"${config.brand_key}"}`),
      { external: true }
    );
  };
  
  return {
    redirectToGoogleSignIn,
  };
}