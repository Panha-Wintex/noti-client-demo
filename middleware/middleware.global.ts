export default defineNuxtRouteMiddleware((to, from) => {
  const accessToken = useCookie("$auth");

  const authRoutes = ['/', '/signin', '/signup', '/signin/callback', '/signup/callback']; // Routes that don't require auth

  const homeRoute = '/home';

  // Home route
  if (!accessToken.value && !authRoutes.includes(to.path)) {
    return navigateTo('/');
  }

  if (to.matched.length === 0) {
    return navigateTo('/404');
  }
  
  // Prevent logged-in users from accessing auth pages
  if (accessToken.value && authRoutes.includes(to.path)) {
    return navigateTo(homeRoute);
  }

});