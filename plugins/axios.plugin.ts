import axios from "axios";
import { isClient } from "@vueuse/core";
import { getAuthToken, clearSecureCookie } from "~/helpers/cookies";

export default defineNuxtPlugin((nuxtApp) => {
  const runtimeConfig = useRuntimeConfig();

  const axiosInstance = axios.create({
    baseURL: runtimeConfig.public.api,
  });

  axiosInstance.interceptors.request.use(
    (config) => {
      const accessToken = isClient ? getAuthToken() : null;
      const { $i18n } = useNuxtApp();

      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }

      //config.headers["X-Domain"] = "smst2fly-frontend.pages.dev";
      config.headers["Accept-Language"] = $i18n?.locale?.value || "en";

      return config;
    },
    async (error) => {
      console.error("Axios request error:", error);
      return Promise.reject(error);
    }
  );

  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      const accessToken = getAuthToken();

      if (error.response?.status === 401 && accessToken) {
        // Delete token
        clearSecureCookie("$auth");

        // Redirect to login page
        const localPath = useLocalePath();
        navigateTo(localPath("/"), { external: true });
      }

      return Promise.reject(error);
    }
  );

  return {
    provide: { axios: axiosInstance },
  };
});
