<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold">Mis Pedidos</h1>
      <NuxtLink to="/account" class="text-sm text-orange-600 hover:underline">← Volver a mi cuenta</NuxtLink>
    </div>

    <div v-if="!isLoggedIn" class="text-center py-8">
      <p class="text-gray-500 mb-4">Debes iniciar sesión para ver tus pedidos.</p>
      <NuxtLink to="/account" class="text-orange-600 underline">Ir a Mi Cuenta</NuxtLink>
    </div>

    <div v-else-if="loading" class="text-center py-8">
      <span class="text-gray-500">Cargando pedidos...</span>
    </div>

    <div v-else-if="orders.length === 0" class="text-center py-8">
      <p class="text-gray-500">No tienes pedidos aún.</p>
      <NuxtLink to="/products" class="text-orange-600 underline mt-2 inline-block">Ir a la tienda</NuxtLink>
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="order in orders"
        :key="order.id"
        class="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow"
      >
        <NuxtLink :to="`/order/${order.order_number}`" class="block">
          <div class="flex justify-between items-start">
            <div>
              <p class="font-semibold">Pedido #{{ order.order_number }}</p>
              <p class="text-sm text-gray-500">{{ formatDate(order.created_at) }}</p>
            </div>
            <span
              class="px-3 py-1 text-xs font-medium rounded-full"
              :class="statusClass(order.status)"
            >
              {{ statusLabel(order.status) }}
            </span>
          </div>
          <div class="mt-3 flex items-center justify-between">
            <div class="text-sm text-gray-600">
              {{ order.items?.length || 0 }} producto(s) — <strong>${{ formatPrice(order.total) }}</strong>
            </div>
            <span class="text-sm text-orange-600 font-medium">Ver seguimiento →</span>
          </div>
        </NuxtLink>
      </div>

      <div v-if="pagination.last_page > 1" class="flex justify-center mt-6">
        <div class="flex space-x-2">
          <button
            :disabled="pagination.current_page <= 1"
            class="px-3 py-1.5 text-sm border rounded hover:bg-gray-100 disabled:opacity-50"
            @click="loadPage(pagination.current_page - 1)"
          >
            Anterior
          </button>
          <button
            v-for="page in pagination.last_page"
            :key="page"
            :class="['px-3 py-1.5 text-sm border rounded', page === pagination.current_page ? 'bg-orange-600 text-white border-orange-600' : 'hover:bg-gray-100']"
            @click="loadPage(page)"
          >
            {{ page }}
          </button>
          <button
            :disabled="pagination.current_page >= pagination.last_page"
            class="px-3 py-1.5 text-sm border rounded hover:bg-gray-100 disabled:opacity-50"
            @click="loadPage(pagination.current_page + 1)"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const api = useApi()
const { isLoggedIn, fetchUser } = useCustomerAuth()

useSeo({ title: 'Mis Pedidos' })

const orders = ref<any[]>([])
const loading = ref(true)
const pagination = ref<any>({ current_page: 1, last_page: 1, total: 0 })

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

function formatDate(date: string) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })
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

async function loadPage(page = 1) {
  loading.value = true
  try {
    const res = await api.get('/customer/orders', { params: { page } })
    orders.value = res.data?.data || []
    pagination.value = res.data?.meta || pagination.value
  } catch {
    orders.value = []
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  if (!isLoggedIn.value) {
    loading.value = false
    return
  }
  await fetchUser()
  await loadPage(1)
})
</script>
