
export default function () {
  const redirectToGoogleSignIn = async () => {
    const runtimeConfig = useRuntimeConfig()
    const configStore = useConfigStore()
    const origin = useCookie("origin");

    console.log("origin", origin.value);

    await navigateTo(
      `${runtimeConfig.public.api}/auth/google?state={"redirectUrl":"${origin.value}","brandKey":"${configStore.config.brand_key}"}`,
      { external: true }
    );
  };
  return {
    redirectToGoogleSignIn,
  };
}