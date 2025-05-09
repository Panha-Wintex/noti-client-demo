export default defineNuxtRouteMiddleware((to) => {
  const accessToken = useCookie('$auth');

  const localePrefix = to.path.split('/')[1];
  const supportedLocales = ['en', 'kh'];
  const locale = supportedLocales.includes(localePrefix) ? localePrefix : 'en';

  const normalizedPath = supportedLocales.includes(localePrefix)
    ? '/' + to.path.split('/').slice(2).join('/')
    : to.path;

  const isPublicRoute = ['/', '/signin', '/signup', '/signin/callback', '/signup/callback'].includes(normalizedPath);
  const is404 = to.matched.length === 0;

  if (is404) return navigateTo(`/${locale}/404`);
  if (!accessToken.value && !isPublicRoute) return navigateTo(`/${locale}/`);
  if (accessToken.value && isPublicRoute) return navigateTo(`/${locale}/home`);
});
