export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.config.errorHandler = (error, instance, info) => {
    // handle error, e.g. report to a service
    console.error("Vue error:", error, info);
    navigateTo("/error");
  };

  // Handle Vue errors
  nuxtApp.hook("vue:error", (error, instance, info) => {
    // handle error, e.g. report to a service
    console.error("Vue hook error:", error, info);
    navigateTo("/error");
  });

  // Handle API errors
  nuxtApp.hook("app:error", (error) => {
    // Handle API and other app-level errors
    console.error("App error:", error);
    // Don't redirect for validation errors or client-side errors
    if (error.statusCode) {
      // Handle specific status codes
      switch (error.statusCode) {
        case 400:
          // Bad request - usually validation errors, don't redirect
          console.warn("Validation error:", error.message);
          break;
        case 401:
          // Unauthorized - redirect to login
          const localePath = useLocalePath();
          navigateTo(localePath("/"));
          break;
        case 403:
          // Forbidden
          navigateTo("/error");
          break;
        case 404:
          // Not found
          const localePath404 = useLocalePath();
          navigateTo(localePath404("/404"));
          break;
        case 422:
          // Unprocessable entity - usually validation errors, don't redirect
          console.warn("Validation error:", error.message);
          break;
        case 500:
        default:
          // Server error or other errors
          navigateTo("/error");
          break;
      }
    } else {
      // Non-HTTP errors - check if it's a form validation error
      if (error.message && error.message.includes("validation")) {
        console.warn("Form validation error:", error.message);
        return; // Don't redirect for validation errors
      }
      navigateTo("/error");
    }
  });
});
