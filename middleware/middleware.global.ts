import { getNormalizedPath } from "~/helpers/locale";
import { getAuthToken } from "~/helpers/cookies";

export default defineNuxtRouteMiddleware((to) => {
  const nuxtApp = useNuxtApp();

  const accessToken = getAuthToken();
  const localPath = useLocalePath();

  const normalizedPath = getNormalizedPath(to.path);

  const isPublicRoute = [
    "/",
    "/signin",
    "/signup",
    "/signin/callback",
    "/signup/callback",
    "/error",
  ].includes(normalizedPath);
  const is404 = to.matched.length === 0;

  if (is404) return navigateTo(localPath("/404"));
  if (!accessToken && !isPublicRoute) return navigateTo(localPath("/"));
  if (accessToken && isPublicRoute && normalizedPath !== "/error")
    return navigateTo(localPath("/home/dashboard"));
});
