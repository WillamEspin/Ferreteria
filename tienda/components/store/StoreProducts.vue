<template>
  <section
    class="max-w-7xl mx-auto px-4 py-12"
    :style="{ fontFamily: cardConfig.font_family || 'inherit' }"
  >
    <h2
      v-if="config.title"
      class="text-2xl font-bold mb-8"
    >
      {{ config.title }}
    </h2>
    <div
      class="grid gap-4"
      :style="{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }"
    >
      <NuxtLink
        v-for="product in products"
        :key="product.id"
        :to="`/products/${product.slug}`"
        class="bg-white overflow-hidden group"
        :style="cardStyle"
      >
        <div
          class="bg-gray-100 relative overflow-hidden"
          :style="{ aspectRatio: imageRatio }"
        >
          <img
            :src="product.images?.[0]?.url || 'https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen'"
            :alt="product.name"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div
            v-if="showBadge && product.sale_price"
            class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded"
          >
            -{{ discountPercent(product) }}%
          </div>
        </div>
        <div class="p-3">
          <p
            v-if="showBrand && product.brand?.name"
            class="text-xs mb-1"
            :style="{ color: cardConfig.brand_color }"
          >
            {{ product.brand.name }}
          </p>
          <h3
            v-if="showName"
            class="text-sm font-medium line-clamp-2"
            :style="{ color: cardConfig.title_color }"
          >
            {{ product.name }}
          </h3>
          <div
            v-if="showRating && product.rating"
            class="flex items-center gap-1 mt-1"
          >
            <span
              v-for="i in 5"
              :key="i"
              class="text-sm"
              :class="i <= Math.round(product.rating) ? 'text-yellow-500' : 'text-gray-300'"
            >★</span>
            <span class="text-xs text-gray-400">{{ product.rating }}</span>
          </div>
          <div
            v-if="showPrice"
            class="mt-2 flex items-center space-x-2"
          >
            <span
              v-if="product.sale_price"
              class="text-base font-bold"
              :style="{ color: cardConfig.sale_price_color }"
            >
              ${{ formatPrice(product.sale_price) }}
            </span>
            <span
              :class="product.sale_price ? 'text-xs line-through text-gray-400' : 'text-base font-bold'"
              :style="product.sale_price ? undefined : { color: cardConfig.price_color }"
            >
              ${{ formatPrice(product.price) }}
            </span>
          </div>
          <button
            v-if="showButton"
            type="button"
            class="mt-3 w-full text-sm font-semibold py-2 px-3 rounded transition-opacity hover:opacity-90"
            :style="{ backgroundColor: cardConfig.button_color, color: cardConfig.button_text_color }"
          >
            {{ cardConfig.button_text || 'Ver producto' }}
          </button>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const api = useApi()

const products = ref<any[]>([])
const cardConfig = ref<Record<string, any>>({
  layout: 'grid',
  columns: 3,
  show_brand: true,
  show_name: true,
  show_price: true,
  show_sale_badge: true,
  show_button: false,
  show_rating: false,
  button_text: 'Ver producto',
  image_ratio: 'square',
  card_radius: 12,
  card_shadow: true,
  background_color: '#ffffff',
  title_color: '#111827',
  brand_color: '#6b7280',
  price_color: '#ea580c',
  sale_price_color: '#16a34a',
  button_color: '#ea580c',
  button_text_color: '#ffffff',
  font_family: 'inherit',
})

const imageRatio = computed(() => {
  const ratios: Record<string, string> = {
    square: '1 / 1',
    portrait: '3 / 4',
    landscape: '4 / 3',
  }

  return ratios[cardConfig.value.image_ratio] || '1 / 1'
})

const columns = computed(() => {
  if (cardConfig.value.layout === 'list')
    return 1
  const c = Number(cardConfig.value.columns) || 3

  return Math.min(Math.max(c, 2), 6)
})

const cardStyle = computed(() => ({
  borderRadius: `${Number(cardConfig.value.card_radius) || 12}px`,
  backgroundColor: cardConfig.value.background_color || '#ffffff',
  boxShadow: cardConfig.value.card_shadow ? '0 1px 3px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.08)' : 'none',
}))

const showBrand = computed(() => cardConfig.value.show_brand !== false)
const showName = computed(() => cardConfig.value.show_name !== false)
const showPrice = computed(() => cardConfig.value.show_price !== false)
const showBadge = computed(() => cardConfig.value.show_sale_badge !== false)
const showButton = computed(() => cardConfig.value.show_button === true)
const showRating = computed(() => cardConfig.value.show_rating === true)

function discountPercent(product: any) {
  const p = Number(product.price)
  const s = Number(product.sale_price)
  if (!s || !p)
    return 0

  return Math.round((1 - s / p) * 100)
}

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

onMounted(async () => {
  try {
    const [productsRes, cardRes] = await Promise.all([
      api.get(getEndpoint(), { params: { per_page: props.config.limit || 12 } }),
      api.get('/store-settings/product-card').catch(() => ({ data: {} })),
    ])

    products.value = productsRes.data.data || []
    if (cardRes.data?.data)
      cardConfig.value = { ...cardConfig.value, ...cardRes.data.data }
  }
  catch {
    products.value = []
  }
})

function getEndpoint() {
  if (props.config.type === 'featured')
    return '/products/featured'
  if (props.config.type === 'recent')
    return '/products/recent'
  if (props.config.type === 'on-sale')
    return '/products/on-sale'

  return '/products'
}
</script>
