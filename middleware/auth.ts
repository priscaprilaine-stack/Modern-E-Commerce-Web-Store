export default defineNuxtRouteMiddleware(async (to) => {
  const { isAuthenticated, user, fetchMe } = useAuth()

  if (!isAuthenticated.value) {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }

  if (!user.value) await fetchMe()

  if (!user.value) {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }
})
