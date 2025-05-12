export default function () {
  const redirectToGoogleSignIn = async () => {
    const localePath = useLocalePath();
    const runtimeConfig = useRuntimeConfig()
    const configStore = useConfigStore()
    const origin = useCookie("origin");

    await navigateTo(
      localePath(`${runtimeConfig.public.api}/auth/google?state={"redirectUrl":"${origin.value}","brandKey":"${configStore.config.brand_key}"}`),
      { external: true }
    );
  };
  
  return {
    redirectToGoogleSignIn,
  };
}