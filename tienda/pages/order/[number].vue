<template>
  <div class="max-w-3xl mx-auto px-4 py-8">
    <div v-if="!isLoggedIn" class="text-center py-16">
      <p class="text-gray-500 mb-4">Debes iniciar sesión para ver el seguimiento de tu pedido.</p>
      <NuxtLink to="/account" class="text-orange-600 underline">Ir a Mi Cuenta</NuxtLink>
    </div>

    <div v-else-if="loading" class="text-center py-16">
      <span class="text-gray-500">Cargando pedido...</span>
    </div>

    <div v-else-if="!order" class="text-center py-16">
      <p class="text-gray-500">No se encontró el pedido.</p>
      <NuxtLink to="/account/orders" class="text-orange-600 underline mt-2 inline-block">Mis pedidos</NuxtLink>
    </div>

    <div v-else>
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-bold">Seguimiento de Pedido</h1>
        <NuxtLink to="/account/orders" class="text-sm text-orange-600 hover:underline">← Mis pedidos</NuxtLink>
      </div>

      <!-- Header card -->
      <div class="bg-white border rounded-lg p-6 mb-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p class="text-sm text-gray-500">Pedido</p>
            <p class="font-bold text-lg">#{{ order.order_number }}</p>
            <p class="text-sm text-gray-500 mt-1">Realizado el {{ formatDate(order.created_at) }}</p>
          </div>
          <div class="text-right">
            <span
              class="inline-block px-4 py-1.5 text-sm font-medium rounded-full"
              :class="statusClass(order.status)"
            >
              {{ statusLabel(order.status) }}
            </span>
            <p class="text-sm text-gray-500 mt-2">Total: <strong>${{ formatPrice(order.total) }}</strong></p>
          </div>
        </div>
      </div>

      <!-- Progress timeline -->
      <div v-if="order.status !== 'cancelled'" class="bg-white border rounded-lg p-6 mb-6">
        <div class="relative">
          <div class="absolute top-5 left-0 right-0 h-0.5 bg-gray-200" />
          <div
            class="absolute top-5 left-0 h-0.5 bg-orange-600 transition-all duration-500"
            :style="{ width: `${progressPercent}%` }"
          />
          <div class="relative flex justify-between">
            <div v-for="step in steps" :key="step.status" class="flex flex-col items-center text-center" :style="{ width: `${100 / steps.length}%` }">
              <div
                class="w-10 h-10 rounded-full flex items-center justify-center border-2 z-10"
                :class="step.completed
                  ? 'bg-orange-600 border-orange-600 text-white'
                  : 'bg-white border-gray-300 text-gray-400'"
              >
                <svg v-if="step.completed" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                <span v-else class="text-xs font-semibold">{{ step.icon }}</span>
              </div>
              <p class="mt-2 text-xs font-medium" :class="step.completed ? 'text-gray-900' : 'text-gray-400'">{{ step.label }}</p>
              <p v-if="step.date" class="text-[11px] text-gray-400">{{ formatDate(step.date) }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="bg-red-50 border border-red-200 rounded-lg p-6 mb-6 text-center">
        <p class="text-red-700 font-medium">Este pedido fue cancelado</p>
      </div>

      <!-- Items -->
      <div class="bg-white border rounded-lg p-6 mb-6">
        <h2 class="font-semibold mb-4">Artículos del pedido</h2>
        <div v-for="item in order.items" :key="item.id" class="flex items-center space-x-4 py-3 border-b last:border-0">
          <div class="w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
            <img
              :src="item.product?.images?.[0]?.url || 'https://placehold.co/64x64/e0e0e0/666?text=Sin+imagen'"
              :alt="item.product_name"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="flex-1 min-w-0">
            <NuxtLink v-if="item.product" :to="`/products/${item.product.slug}`" class="text-sm font-medium hover:text-orange-600 line-clamp-1">{{ item.product_name }}</NuxtLink>
            <p v-else class="text-sm font-medium">{{ item.product_name }}</p>
            <p class="text-xs text-gray-500">Cantidad: {{ item.quantity }} · SKU: {{ item.sku }}</p>
          </div>
          <div class="text-right text-sm">
            <p class="font-semibold">${{ formatPrice(item.total) }}</p>
          </div>
        </div>
      </div>

      <!-- Addresses -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div class="bg-white border rounded-lg p-6">
          <h2 class="font-semibold mb-2">Dirección de Envío</h2>
          <p class="text-sm text-gray-600 whitespace-pre-line">{{ formatAddress(order.shipping_address) }}</p>
        </div>
        <div class="bg-white border rounded-lg p-6">
          <h2 class="font-semibold mb-2">Método de Pago</h2>
          <p class="text-sm text-gray-600 capitalize">{{ order.payment_method }}</p>
          <p class="text-sm text-gray-600 capitalize mt-1">{{ order.payment_status }}</p>
          <p class="text-sm text-gray-600 capitalize mt-1">Envío: {{ order.shipping_method }}</p>
        </div>
      </div>

      <NuxtLink to="/products" class="inline-block bg-orange-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors">
        Seguir comprando
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const api = useApi()
const { isLoggedIn, fetchUser } = useCustomerAuth()

useSeo({ title: 'Seguimiento de Pedido' })

const order = ref<any>(null)
const loading = ref(true)

const steps = computed(() => {
  const statuses = [
    { status: 'pending', label: 'Pedido realizado', icon: '1' },
    { status: 'processing', label: 'En proceso', icon: '2' },
    { status: 'shipped', label: 'En camino', icon: '3' },
    { status: 'delivered', label: 'Entregado', icon: '4' },
  ]
  const current = statusIndex(order.value?.status)
  return statuses.map((s, i) => ({
    ...s,
    completed: i <= current,
    date: i <= current ? order.value?.updated_at : null,
  }))
})

const progressPercent = computed(() => {
  if (!order.value || order.value.status === 'cancelled') return 0
  const total = steps.value.length - 1
  const current = statusIndex(order.value?.status)
  return (current / total) * 100
})

function statusIndex(status: string) {
  const map: Record<string, number> = { pending: 0, processing: 1, shipped: 2, delivered: 3 }
  return map[status] ?? -1
}

function statusClass(status: string) {
  const map: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  }
  return map[status] || 'bg-gray-100 text-gray-800'
}

function statusLabel(status: string) {
  const map: Record<string, string> = {
    pending: 'Pendiente',
    processing: 'Procesando',
    shipped: 'Enviado',
    delivered: 'Entregado',
    cancelled: 'Cancelado',
  }
  return map[status] || status
}

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

function formatDate(date: string) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })
}

function formatAddress(addr: any) {
  if (!addr) return 'No disponible'
  const parts = [addr.address, addr.city, addr.state, addr.zipcode].filter(Boolean)
  return parts.join(', ') || 'No disponible'
}

onMounted(async () => {
  if (!isLoggedIn.value) {
    loading.value = false
    return
  }
  await fetchUser()
  try {
    const res = await api.get(`/orders/${route.params.number}/by-number`)
    order.value = res.data?.data || null
  } catch {
    order.value = null
  } finally {
    loading.value = false
  }
})
</script>
