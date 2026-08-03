export function useNotifications() {
  const api = useApi()
  const { isLoggedIn } = useCustomerAuth()

  const notifications = useState<any[]>('customer-notifications', () => [])
  const unreadCount = useState<number>('customer-notifications-unread', () => 0)

  let pollTimer: ReturnType<typeof setInterval> | null = null

  async function fetchNotifications() {
    if (!isLoggedIn.value) return
    try {
      const res = await api.get('/customer/notifications', { params: { per_page: 20 } })
      notifications.value = res.data?.data || []
    } catch {
      // ignore
    }
  }

  async function fetchUnread() {
    if (!isLoggedIn.value) {
      unreadCount.value = 0
      return
    }
    try {
      const res = await api.get('/customer/notifications/unread')
      unreadCount.value = res.data?.data?.unread || 0
    } catch {
      unreadCount.value = 0
    }
  }

  async function refresh() {
    await Promise.all([fetchNotifications(), fetchUnread()])
  }

  function startPolling() {
    stopPolling()
    if (!isLoggedIn.value) return
    pollTimer = setInterval(refresh, 30000)
  }

  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer)
      pollTimer = null
    }
  }

  async function markAsRead(id: number) {
    try {
      await api.post(`/customer/notifications/${id}/read`)
      const notif = notifications.value.find((n: any) => n.id === id)
      if (notif && !notif.read_at) {
        notif.read_at = new Date().toISOString()
        unreadCount.value = Math.max(0, unreadCount.value - 1)
      }
    } catch {
      // ignore
    }
  }

  async function markAllAsRead() {
    try {
      await api.post('/customer/notifications/read-all')
      notifications.value.forEach((n: any) => { n.read_at = new Date().toISOString() })
      unreadCount.value = 0
    } catch {
      // ignore
    }
  }

  watch(isLoggedIn, (loggedIn) => {
    if (loggedIn) {
      refresh()
      startPolling()
    } else {
      stopPolling()
      notifications.value = []
      unreadCount.value = 0
    }
  }, { immediate: true })

  if (import.meta.client) {
    onUnmounted(stopPolling)
  }

  return {
    notifications,
    unreadCount,
    refresh,
    fetchNotifications,
    fetchUnread,
    startPolling,
    stopPolling,
    markAsRead,
    markAllAsRead,
  }
}
