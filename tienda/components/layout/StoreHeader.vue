<template>
  <header
    :class="['bg-white shadow-sm z-50', config.is_sticky ? 'sticky top-0' : '']"
    :style="{ fontFamily: config.font_family, backgroundColor: config.background_color, color: config.text_color }"
  >
    <div :class="config.layout === 'full-width' ? 'w-full px-4' : 'max-w-7xl mx-auto px-4'">
      <div class="flex items-center justify-between" :style="{ minHeight: '64px' }">
        <NuxtLink to="/" class="flex items-center space-x-2 shrink-0">
          <img
            v-if="config.logo?.url"
            :src="config.logo.url"
            :width="config.logo.width || 160"
            :height="config.logo.height || 48"
            alt="Logo"
            class="object-contain"
            style="max-height:48px"
          />
          <span
            v-else
            class="text-2xl font-bold"
            :style="{ color: config.hover_color }"
          >
            {{ config.site_name || 'Ferretería' }}
          </span>
        </NuxtLink>

        <div v-if="config.show_search" class="hidden sm:block flex-1 max-w-lg mx-6" ref="searchContainerRef">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar productos..."
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 outline-none"
              :style="{ borderColor: config.text_color + '33', color: config.text_color, backgroundColor: 'transparent', accentColor: config.hover_color }"
              @keyup.enter="search"
              @focus="showDropdown = searchResults.length > 0"
            />
            <button
              class="absolute right-2 top-1/2 -translate-y-1/2"
              :style="{ color: config.text_color }"
              @click="search"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <div v-if="showDropdown" class="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border z-50 max-h-80 overflow-y-auto">
              <NuxtLink v-for="result in searchResults" :key="result.id" :to="`/products/${result.slug}`" class="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors" @click="showDropdown = false">
                <img :src="result.images?.[0]?.url || 'https://placehold.co/48x48/e0e0e0/666?text=Sin+imagen'" alt="" class="w-12 h-12 object-cover rounded" />
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium truncate">{{ result.name }}</p>
                  <p class="text-sm font-bold text-orange-600">${{ formatPrice(result.sale_price || result.price) }}</p>
                </div>
              </NuxtLink>
              <div v-if="!searchResults.length && searchQuery.trim()" class="px-4 py-3 text-sm text-gray-500 text-center">
                No se encontraron productos
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-center space-x-4 shrink-0">
          <!-- User / Account -->
          <button
            v-if="!isLoggedIn"
            :style="{ color: config.text_color }"
            class="hover:opacity-70"
            title="Iniciar sesión"
            @click="showAuthModal = true"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
          <div v-else class="relative" ref="userMenuRef">
            <button
              :style="{ color: config.text_color }"
              class="hover:opacity-70 relative"
              :title="user?.name || 'Mi cuenta'"
              @click="showUserMenu = !showUserMenu"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              <span
                v-if="!isVerified"
                class="absolute -top-1 -right-1 w-2.5 h-2.5 bg-yellow-400 rounded-full"
                title="Correo no verificado"
              />
            </button>
            <div
              v-if="showUserMenu"
              class="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-1 z-50"
              :style="{ color: '#374151' }"
            >
              <div class="px-4 py-2 text-sm font-medium border-b truncate">{{ user?.name }}</div>
              <NuxtLink to="/account" class="block px-4 py-2 text-sm hover:bg-gray-50" @click="showUserMenu = false">Mi Cuenta</NuxtLink>
              <NuxtLink to="/account/orders" class="block px-4 py-2 text-sm hover:bg-gray-50" @click="showUserMenu = false">Mis Pedidos</NuxtLink>
              <button
                v-if="!isVerified"
                class="w-full text-left px-4 py-2 text-sm text-yellow-600 hover:bg-gray-50"
                @click="handleResendVerification"
              >
                Verificar correo
              </button>
              <hr class="my-1" />
              <button
                class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                @click="handleLogout"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>

          <NuxtLink to="/wishlist" :style="{ color: config.text_color }" class="relative hover:opacity-70" title="Favoritos">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span
              v-show="wishlistCount > 0"
              class="absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
              :style="{ backgroundColor: config.hover_color }"
            >
              {{ wishlistCount }}
            </span>
          </NuxtLink>

          <!-- Notifications -->
          <div v-if="isLoggedIn" class="relative" ref="notifMenuRef">
            <button
              :style="{ color: config.text_color }"
              class="relative hover:opacity-70"
              title="Notificaciones"
              @click="toggleNotifications"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span
                v-if="notifications.unreadCount > 0"
                class="absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse"
                :style="{ backgroundColor: '#ef4444' }"
              >
                {{ notifications.unreadCount > 99 ? '99+' : notifications.unreadCount }}
              </span>
            </button>
            <div
              v-if="showNotifications"
              class="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border py-1 z-50"
              :style="{ color: '#374151' }"
            >
              <div class="flex items-center justify-between px-4 py-2 border-b">
                <span class="text-sm font-semibold">Notificaciones</span>
                <button
                  v-if="notifications.unreadCount > 0"
                  class="text-xs text-orange-600 hover:underline"
                  @click="notifications.markAllAsRead()"
                >
                  Marcar todas como leídas
                </button>
              </div>
              <div class="max-h-80 overflow-y-auto">
                <div v-if="!notifications.notifications.length" class="px-4 py-8 text-center text-sm text-gray-500">
                  No tienes notificaciones
                </div>
                <button
                  v-for="notif in notifications.notifications"
                  :key="notif.id"
                  class="w-full text-left px-4 py-3 hover:bg-gray-50 border-b last:border-0 transition-colors"
                  :class="!notif.read_at ? 'bg-orange-50/50' : ''"
                  @click="handleNotificationClick(notif)"
                >
                  <div class="flex items-start space-x-2">
                    <span
                      v-if="!notif.read_at"
                      class="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                      :style="{ backgroundColor: '#ef4444' }"
                    />
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-medium">{{ notif.title }}</p>
                      <p v-if="notif.message" class="text-xs text-gray-500 line-clamp-2">{{ notif.message }}</p>
                      <p class="text-[11px] text-gray-400 mt-1">{{ timeAgo(notif.created_at) }}</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <NuxtLink to="/cart" :style="{ color: config.text_color }" class="relative hover:opacity-70" title="Carrito">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            <span
              v-show="cart.totalItems > 0"
              class="absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
              :style="{ backgroundColor: config.hover_color }"
            >
              {{ cart.totalItems }}
            </span>
          </NuxtLink>
        </div>
      </div>

      <nav
        v-if="config.navigation?.length"
        class="hidden md:flex items-center space-x-6 py-3 border-t"
        :style="{ borderColor: config.text_color + '1a' }"
      >
        <NuxtLink
          v-for="item in config.navigation"
          :key="item.label"
          :to="item.link"
          class="text-sm font-medium transition-colors"
          :style="{ color: config.text_color }"
          @mouseenter="$event.target.style.color = config.hover_color"
          @mouseleave="$event.target.style.color = config.text_color"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
    </div>

    <AuthModal v-model="showAuthModal" :hover-color="config.hover_color" @login-success="onAuthSuccess" @register-success="onAuthSuccess" />
  </header>
</template>

<script setup lang="ts">
const router = useRouter()
const cart = useCart()
const api = useApi()
const searchQuery = ref('')
const searchResults = ref<any[]>([])
const showDropdown = ref(false)
const searchContainerRef = ref<HTMLElement | null>(null)

const { user, isLoggedIn, isVerified, logout, sendVerificationEmail, fetchUser } = useCustomerAuth()
const notifications = useNotifications()
const wishlist = useWishlist()

const wishlistCount = computed(() => wishlist.ids.value.length)

const showAuthModal = ref(false)
const showUserMenu = ref(false)
const showNotifications = ref(false)
const notifMenuRef = ref<HTMLElement | null>(null)

const config = ref({
  logo: { url: '', width: 160, height: 48 },
  site_name: 'Ferretería',
  font_family: 'Inter, system-ui, sans-serif',
  background_color: '#ffffff',
  text_color: '#374151',
  hover_color: '#ff6f00',
  is_sticky: true,
  show_search: true,
  layout: 'centered',
  navigation: [
    { label: 'Inicio', link: '/' },
    { label: 'Productos', link: '/products' },
  ],
})

function onAuthSuccess() {
  showUserMenu.value = true
}

function toggleNotifications() {
  showNotifications.value = !showNotifications.value
}

function handleNotificationClick(notif: any) {
  notifications.markAsRead(notif.id)
  if (notif.data?.order_number) {
    showNotifications.value = false
    router.push(`/order/${notif.data.order_number}`)
  }
}

function timeAgo(date: string) {
  if (!date) return ''
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000)
  if (seconds < 60) return 'Ahora mismo'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `Hace ${minutes} min`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `Hace ${hours} h`
  const days = Math.floor(hours / 24)
  if (days < 7) return `Hace ${days} día${days > 1 ? 's' : ''}`
  return new Date(date).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })
}

async function handleLogout() {
  showUserMenu.value = false
  await logout()
  router.push('/')
}

function handleResendVerification() {
  sendVerificationEmail()
  alert('Correo de verificación enviado. Revisa tu bandeja de entrada.')
}

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

let debounceTimer: ReturnType<typeof setTimeout> | null = null

watch(searchQuery, (val) => {
  if (debounceTimer) clearTimeout(debounceTimer)
  if (!val.trim()) {
    searchResults.value = []
    showDropdown.value = false
    return
  }
  debounceTimer = setTimeout(async () => {
    try {
      const { data } = await api.get('/products/search', { params: { q: val, limit: 5 } })
      searchResults.value = data.data || []
      showDropdown.value = searchResults.value.length > 0
    } catch {
      searchResults.value = []
      showDropdown.value = false
    }
  }, 300)
})

function onClickOutside(event: MouseEvent) {
  if (searchContainerRef.value && !searchContainerRef.value.contains(event.target as Node)) {
    showDropdown.value = false
  }
  if (notifMenuRef.value && !notifMenuRef.value.contains(event.target as Node)) {
    showNotifications.value = false
  }
}

function search() {
  showDropdown.value = false
  if (searchQuery.value.trim()) {
    router.push(`/products?search=${encodeURIComponent(searchQuery.value.trim())}`)
  }
}

onMounted(async () => {
  document.addEventListener('click', onClickOutside)
  try {
    const res = await api.get('/store-settings/header')
    if (res.data?.data) {
      config.value = { ...config.value, ...res.data.data }
      const nav = config.value.navigation || []
      const hasProducts = nav.some((item: any) => (item.link || '').trim() === '/products' || String(item.slug || '').toLowerCase() === 'productos' || String(item.label || '').toLowerCase() === 'productos')

      if (!hasProducts)
        nav.push({ label: 'Productos', link: '/products', slug: 'productos', order: nav.length })

      config.value.navigation = nav
    }
  } catch {
    // Use defaults
  }
  if (isLoggedIn.value) {
    await fetchUser()
    wishlist.fetchServer()
    cart.fetchServerCart()
  }
})

onUnmounted(() => {
  document.removeEventListener('click', onClickOutside)
  if (debounceTimer) clearTimeout(debounceTimer)
})
</script>
