import { getNormalizedPath } from "~/helpers/locale";

export default defineNuxtRouteMiddleware((to) => {
  const nuxtApp = useNuxtApp();

  // nuxtApp.hook("app:error", async (err) => {
  //   // log เว็บ analytics ฯลฯ
  //   console.error(err);

  //   // redirect ไป /oops หรือหน้าอื่น
  //   await navigateTo("/oops");
  // });

  const accessToken = useCookie("$auth");
  const localPath = useLocalePath();

  const normalizedPath = getNormalizedPath(to.path);

  const isPublicRoute = [
    "/",
    "/signin",
    "/signup",
    "/signin/callback",
    "/signup/callback",
  ].includes(normalizedPath);
  const is404 = to.matched.length === 0;

  if (is404) return navigateTo(localPath("/404"));
  if (!accessToken.value && !isPublicRoute) return navigateTo(localPath("/"));
  if (accessToken.value && isPublicRoute)
    return navigateTo(localPath("/home/dashboard"));
});
