import axios from 'axios'
import { isClient } from '@vueuse/core'

export default defineNuxtPlugin((nuxtApp) => {
  const runtimeConfig = useRuntimeConfig()

  const axiosInstance = axios.create({
    baseURL: runtimeConfig.public.api,
  })

  axiosInstance.interceptors.request.use(
    (config) => {
      const runtimeConfig = useRuntimeConfig();
      const accessToken = isClient ? useCookie('$auth') : { value: null };
      const { $i18n } = useNuxtApp();

      if (accessToken?.value) {
        config.headers.Authorization = `Bearer ${accessToken.value}`;
      }

      // config.headers["X-Domain"] = runtimeConfig.public.domain || "";
      config.headers["Accept-Language"] = $i18n?.locale?.value || "en";

      return config;
    },
    async (error) => {
      return Promise.reject(error);
    }
  )

  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      const accessToken = isClient ? useCookie('$auth') : { value: null };

      if (error.response?.status === 401) {
        accessToken.value = null;

        if (isClient) {
          window.location.href = '/';
        }
      }

      return Promise.reject(error);
    }
  )

  return {
    provide: { axios: axiosInstance },
  }
})
