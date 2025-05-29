import { useSecureCookie } from "~/helpers/cookies";

export default function () {
  const redirectToGoogleSignIn = async () => {
    const localePath = useLocalePath();
    const runtimeConfig = useRuntimeConfig();
    const origin = useSecureCookie<string | null>("origin", null);
    const { config } = useWebConfigStore();

    await navigateTo(
      localePath(
        `${runtimeConfig.public.api}/auth/google?state={"redirectUrl":"${origin.value}","brandKey":"${config?.brand_key}"}`
      ),
      { external: true }
    );
  };

  return {
    redirectToGoogleSignIn,
  };
}
