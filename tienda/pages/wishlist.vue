<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-bold">Mis Favoritos</h1>
      <button
        v-if="products.length"
        class="text-sm text-orange-600 hover:underline"
        @click="removeAll"
      >
        Vaciar favoritos
      </button>
    </div>

    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="i in 4" :key="i" class="bg-white rounded-lg shadow-sm p-4 animate-pulse">
        <div class="bg-gray-200 h-48 rounded mb-4" />
        <div class="bg-gray-200 h-4 w-3/4 rounded mb-2" />
        <div class="bg-gray-200 h-4 w-1/2 rounded mb-4" />
        <div class="bg-gray-200 h-6 w-1/3 rounded" />
      </div>
    </div>

    <div v-else-if="!products.length" class="text-center py-16">
      <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
      <p class="text-gray-500">No tienes productos favoritos</p>
      <NuxtLink to="/products" class="text-orange-600 hover:underline mt-2 inline-block">Explorar productos</NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="product in products" :key="product.id" class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
        <NuxtLink :to="`/products/${product.slug}`">
          <div class="aspect-square bg-gray-100 overflow-hidden">
            <img :src="product.images?.[0]?.url || 'https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen'" :alt="product.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          </div>
        </NuxtLink>
        <div class="p-4">
          <p class="text-xs text-gray-500 mb-1">{{ product.brand?.name }}</p>
          <NuxtLink :to="`/products/${product.slug}`" class="font-medium text-sm hover:text-orange-600 line-clamp-2">{{ product.name }}</NuxtLink>
          <div class="mt-2 flex items-center space-x-2">
            <span class="text-lg font-bold text-orange-600">${{ formatPrice(product.sale_price || product.price) }}</span>
          </div>
          <div class="mt-3 flex space-x-2">
            <button class="flex-1 text-sm bg-orange-600 text-white py-2 rounded hover:bg-orange-700 transition-colors" @click="addToCart(product)">Agregar al carrito</button>
            <button class="text-sm bg-gray-200 text-gray-600 px-3 py-2 rounded hover:bg-red-100 hover:text-red-600 transition-colors" @click="removeFromWishlist(product)">Quitar</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const api = useApi()
const cart = useCart()
const wishlist = useWishlist()

useSeo({ title: 'Mis Favoritos' })

const products = ref<any[]>([])
const loading = ref(true)

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

async function fetchProducts() {
  if (!wishlist.ids.value.length) {
    products.value = []
    loading.value = false
    return
  }
  loading.value = true
  try {
    const res = await api.get('/products', { params: { ids: wishlist.ids.value.join(','), per_page: 50 } })
    const list = res.data?.data || []
    const idMap = new Map<number, any>()
    wishlist.ids.value.forEach((id, idx) => {
      const found = list.find((p: any) => p.id === id)
      if (found) idMap.set(id, found)
    })
    products.value = Array.from(idMap.values())
  } catch {
    products.value = []
  } finally {
    loading.value = false
  }
}

function addToCart(product: any) {
  cart.addItem(product)
}

async function removeFromWishlist(product: any) {
  await wishlist.toggle(product)
  products.value = products.value.filter((p: any) => p.id !== product.id)
}

async function removeAll() {
  for (const product of [...products.value]) {
    await wishlist.toggle(product)
  }
  products.value = []
}

onMounted(async () => {
  await wishlist.fetchServer()
  await fetchProducts()
})
</script>
