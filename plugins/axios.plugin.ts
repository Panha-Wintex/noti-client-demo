import axios from "axios";
import { isClient } from "@vueuse/core";

export default defineNuxtPlugin((nuxtApp) => {
  const runtimeConfig = useRuntimeConfig();

  const axiosInstance = axios.create({
    baseURL: runtimeConfig.public.api,
  });

  axiosInstance.interceptors.request.use(
    (config) => {
      const accessToken = isClient ? useCookie("$auth") : { value: null };
      const { $i18n } = useNuxtApp();

      if (accessToken?.value) {
        config.headers.Authorization = `Bearer ${accessToken.value}`;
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
    (response) => response,
    async (error) => {
      const accessToken = isClient ? useCookie("$auth") : { value: null };

      console.error("Axios response error:", {
        status: error.response?.status,
        message: error.response?.data?.message,
        url: error.config?.url,
      });

      if (error.response?.status === 401) {
        accessToken.value = null;

        if (isClient) {
          window.location.href = "/";
        }
      } else if (error.response?.status != 500) {
        console.error("Axios network error:", error);

        // Prevent infinite redirect if already on error page
        if (isClient && !window.location.pathname.includes("/error")) {
          // Create error object to pass to error page
          const errorData = {
            statusCode: error.response?.status || 500,
            statusMessage: error.response?.statusText || "Network Error",
            message:
              error.response?.data?.message ||
              error.message ||
              "An unexpected error occurred",
            url: error.config?.url,
          };

          // Store error data in sessionStorage for the error page to access
          sessionStorage.setItem("errorData", JSON.stringify(errorData));

          // Use window.location for more reliable navigation in error cases
          window.location.href = "/error";
        } else if (!isClient) {
          // For server-side, use navigateTo only if not already on error route
          const route = useRoute();
          if (route.path !== "/error") {
            // Create error object for server-side
            const errorData = {
              statusCode: error.response?.status || 500,
              statusMessage: error.response?.statusText || "Network Error",
              message:
                error.response?.data?.message ||
                error.message ||
                "An unexpected error occurred",
            };

            await navigateTo(
              `/error?statusCode=${
                errorData.statusCode
              }&statusMessage=${encodeURIComponent(
                errorData.statusMessage
              )}&message=${encodeURIComponent(errorData.message)}`
            );
          }
        }
      }

      return Promise.reject(error);
    }
  );

  return {
    provide: { axios: axiosInstance },
  };
});
