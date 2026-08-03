import { canNavigate } from '@layouts/plugins/casl'

export default defineNuxtRouteMiddleware(async to => {
  if (to.meta.public)
    return

  const { status, getSession } = useAuth()
  const isLoggedIn = status.value === 'authenticated'

  if (to.meta.unauthenticatedOnly) {
    if (isLoggedIn)
      return navigateTo('/')
    else
      return undefined
  }

  if (!canNavigate(to) && to.matched.length) {
    return navigateTo(isLoggedIn
      ? { name: 'not-authorized' }
      : { name: 'login' },
    )
  }

  if (!isLoggedIn) {
    const session = await getSession()
    if (!session) {
      return navigateTo({ name: 'login' })
    }
  }
})
