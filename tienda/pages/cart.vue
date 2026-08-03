<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold mb-8">Carrito de Compras</h1>

    <div v-if="cart.items.length" class="space-y-4">
      <div v-for="item in cart.items" :key="item.id" class="bg-white rounded-lg shadow-sm p-4 flex items-center gap-4">
        <img :src="item.image || 'https://placehold.co/80x80/e0e0e0/666?text=N/A'" :alt="item.name" class="w-20 h-20 object-cover rounded" />
        <div class="flex-1 min-w-0">
          <h3 class="font-medium text-sm truncate">{{ item.name }}</h3>
          <p class="text-xs text-gray-500">SKU: {{ item.sku }}</p>
          <p class="text-sm font-bold text-orange-600 mt-1">${{ formatPrice(item.price) }}</p>
        </div>
        <div class="flex items-center border border-gray-300 rounded">
          <button class="px-2 py-1 hover:bg-gray-100 text-sm" @click="cart.updateQuantity(item.id, item.quantity - 1)">-</button>
          <span class="px-3 py-1 text-sm border-x border-gray-300">{{ item.quantity }}</span>
          <button class="px-2 py-1 hover:bg-gray-100 text-sm" @click="cart.updateQuantity(item.id, item.quantity + 1)">+</button>
        </div>
        <p class="text-sm font-bold w-24 text-right">${{ formatPrice(item.price * item.quantity) }}</p>
        <button class="text-gray-400 hover:text-red-500" @click="cart.removeItem(item.id)">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </div>

      <div class="bg-white rounded-lg shadow-sm p-6">
        <div class="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span class="text-orange-600">${{ formatPrice(cart.totalPrice) }}</span>
        </div>
        <NuxtLink to="/checkout" class="block w-full mt-4 bg-orange-600 text-white text-center py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors">
          Proceder al pago
        </NuxtLink>
      </div>
    </div>

    <div v-else class="text-center py-16">
      <svg class="w-20 h-20 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>
      <p class="text-gray-500 text-lg mb-4">Tu carrito está vacío</p>
      <NuxtLink to="/products" class="inline-block bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700">Ver productos</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeo({ title: 'Carrito de Compras' })

const cart = useCart()

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

onMounted(() => {
  cart.fetchServerCart()
})
</script>
