<template>
  <div class="flex flex-col min-h-screen">
    <div v-if="shippingBanner" class="bg-orange-600 text-white text-center text-sm py-1.5">
      {{ shippingBanner }}
    </div>
    <StoreHeader />
    <main class="flex-1">
      <slot />
    </main>
    <StoreFooter />
  </div>
</template>

<script setup lang="ts">
const shippingBanner = useState('shipping-banner', () => '🚚 Envío gratis en pedidos mayores a $999')
</script>
