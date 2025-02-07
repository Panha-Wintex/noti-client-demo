export default defineNuxtRouteMiddleware((to, from) => {
  const accessToken = useCookie("$auth");

  if (accessToken.value)
    navigateTo(`/home`, {
      external: true,
    });
});