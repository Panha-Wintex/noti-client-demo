import axios from 'axios'

export default defineNuxtPlugin((nuxtApp) => {
  const runtimeConfig = useRuntimeConfig()

  const axiosInstance = axios.create({
    baseURL: runtimeConfig.public.api,
  })

  axiosInstance.interceptors.request.use(
    (config) => {
      // Modify request config before sending the request
      const runtimeConfig = useRuntimeConfig();
      const accessToken = useCookie("$auth");
      const { $i18n } = useNuxtApp()

      config.headers.Authorization = `Bearer ${accessToken.value}` || ""
      config.headers["X-Domain"] = runtimeConfig.public.domain || "";
      config.headers["Accept-Language"] = $i18n.locale.value || "en";

      return config
    },
    (error) => {
      // Handle request error
      return Promise.reject(error)
    },
  )

  axiosInstance.interceptors.response.use(
    (response) => {
      // Handle successful response
      return response
    },
    (error) => {
      const accessToken = useCookie("$auth");
      // Handle response error
      if (error.response && error.response.status === 401) {
        accessToken.value = null
      }
      return Promise.reject(error)
    },
  )

  return {
    provide: { axios: axiosInstance },
  }
})
