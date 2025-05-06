export default defineNuxtRouteMiddleware((to) => {
  const accessToken = useCookie('$auth')
  const isPublicRoute = ['/', '/signin', '/signup', '/signin/callback', '/signup/callback'].includes(to.path)
  const is404 = to.matched.length === 0

  if (is404) return navigateTo('/404')
  if (!accessToken.value && !isPublicRoute) return navigateTo('/')
  if (accessToken.value && isPublicRoute) return navigateTo('/home')
})