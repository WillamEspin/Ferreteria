<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <StoreBreadcrumb :config="{ home_text: 'Inicio', items: breadcrumbs }" />
    <div v-if="loading" class="animate-pulse">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-gray-200 aspect-square rounded-lg" />
        <div class="space-y-4">
          <div class="bg-gray-200 h-8 w-3/4 rounded" />
          <div class="bg-gray-200 h-4 w-1/4 rounded" />
          <div class="bg-gray-200 h-6 w-1/3 rounded" />
          <div class="bg-gray-200 h-24 rounded" />
        </div>
      </div>
    </div>

    <div v-else-if="product" class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Image Gallery -->
      <div v-if="sectionEnabled('gallery')">
        <div class="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
          <img :src="mainImage" :alt="product.name" class="w-full h-full object-cover" />
        </div>
        <div v-if="(product.images || []).length > 1" class="flex gap-2">
          <button v-for="(img, idx) in product.images" :key="idx" class="w-20 h-20 border-2 rounded overflow-hidden" :class="selectedImage === idx ? 'border-orange-600' : 'border-transparent'" @click="selectedImage = idx">
            <img :src="img.url" :alt="product.name" class="w-full h-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Product Info -->
      <div v-if="sectionEnabled('info')">
        <p class="text-sm text-gray-500 mb-1">{{ product.brand?.name }}</p>
        <h1 class="text-2xl font-bold mb-2">{{ product.name }}</h1>
        <p class="text-sm text-gray-500 mb-4">SKU: {{ product.sku }}</p>
        <div class="flex items-center space-x-3 mb-4">
          <span v-if="product.sale_price" class="text-3xl font-bold text-orange-600">${{ formatPrice(product.sale_price) }}</span>
          <span :class="[product.sale_price ? 'text-xl line-through text-gray-400' : 'text-3xl font-bold']">${{ formatPrice(product.price) }}</span>
        </div>

        <div class="flex items-center space-x-4 mb-4">
          <span v-if="product.stock > 0 && product.stock <= product.min_stock" class="text-sm font-medium text-orange-600">Últimas unidades</span>
          <span v-else-if="product.stock > 0" class="text-sm font-medium text-green-600">En stock ({{ product.stock }} unidades)</span>
          <span v-else class="text-sm font-medium text-red-600">Agotado</span>
          <span v-if="product.warranty" class="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium">Garantía: {{ product.warranty }}</span>
        </div>

        <p v-if="product.description_short" class="text-gray-600 mb-6">{{ product.description_short }}</p>

        <button
          type="button"
          class="flex items-center space-x-2 text-sm font-medium mb-6 transition-colors"
          :class="isWishlisted(product.id) ? 'text-red-500' : 'text-gray-500 hover:text-red-500'"
          @click="toggleFavorite(product)"
        >
          <svg
            class="w-5 h-5"
            :class="isWishlisted(product.id) ? 'text-red-500' : 'text-gray-400'"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span>{{ isWishlisted(product.id) ? 'En favoritos' : 'Agregar a favoritos' }}</span>
        </button>
      </div>
    </div>

    <div v-else class="text-center py-16">
      <p class="text-gray-500">Producto no encontrado</p>
      <NuxtLink to="/products" class="text-orange-600 hover:underline mt-2 inline-block">Ver todos los productos</NuxtLink>
    </div>

    <!-- Sections below (ordered by design) -->
    <div v-if="product" class="max-w-7xl mx-auto mt-8 space-y-8">
      <template v-for="section in activeSections" :key="section">
        <!-- Buy box -->
        <div v-if="section === 'buy_box'" class="flex items-center space-x-4">
          <div class="flex items-center border border-gray-300 rounded">
            <button class="px-3 py-2 hover:bg-gray-100" @click="quantity = Math.max(1, quantity - 1)">-</button>
            <span class="px-4 py-2 border-x border-gray-300">{{ quantity }}</span>
            <button class="px-3 py-2 hover:bg-gray-100" @click="quantity++">+</button>
          </div>
          <button class="flex-1 bg-orange-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-orange-700 transition-colors" @click="addToCart">Agregar al carrito</button>
        </div>

        <!-- Specs -->
        <div v-if="section === 'specs' && product.specs" class="border-t pt-4">
          <h3 class="font-semibold mb-3">Especificaciones</h3>
          <dl class="grid grid-cols-2 gap-2 text-sm">
            <template v-for="(value, key) in product.specs" :key="key">
              <dt class="text-gray-500">{{ key }}</dt>
              <dd>{{ value }}</dd>
            </template>
          </dl>
        </div>

        <!-- Attributes -->
        <div v-if="section === 'attributes'" class="border-t pt-4 mt-4 space-y-2 text-sm text-gray-600">
          <p v-if="product.material"><strong>Material:</strong> {{ product.material }}</p>
          <p v-if="product.voltage"><strong>Voltaje:</strong> {{ product.voltage }}</p>
          <p v-if="product.power"><strong>Potencia:</strong> {{ product.power }}</p>
          <p v-if="product.capacity"><strong>Capacidad:</strong> {{ product.capacity }}</p>
          <p v-if="product.weight"><strong>Peso:</strong> {{ product.weight }} kg</p>
          <p v-if="product.warranty"><strong>Garantía:</strong> {{ product.warranty }}</p>
        </div>

        <!-- Description -->
        <div v-if="section === 'description' && product.description_long" class="border-t pt-4 mt-4">
          <h3 class="font-semibold mb-3">Descripción</h3>
          <div class="text-sm text-gray-600 whitespace-pre-line">{{ product.description_long }}</div>
        </div>

        <!-- Related Products -->
        <div v-if="section === 'related' && related.length">
          <h2 class="text-xl font-bold mb-6">Productos Relacionados</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <NuxtLink v-for="item in related" :key="item.id" :to="`/products/${item.slug}`" class="bg-white rounded-lg shadow-sm p-3 hover:shadow-md transition-shadow">
              <div class="aspect-square bg-gray-100 rounded mb-2">
                <img :src="item.images?.[0]?.url || 'https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen'" :alt="item.name" class="w-full h-full object-cover rounded" />
              </div>
              <p class="text-sm font-medium line-clamp-2">{{ item.name }}</p>
              <p class="text-sm font-bold text-orange-600 mt-1">${{ formatPrice(item.sale_price || item.price) }}</p>
            </NuxtLink>
          </div>
        </div>

        <!-- Customer Reviews -->
        <div v-if="section === 'reviews'" class="mt-4">
          <h2 class="text-xl font-bold mb-6">Reseñas de Clientes</h2>

      <div v-if="reviews.length" class="mb-8">
        <div class="flex items-center space-x-2 mb-6">
          <div class="flex">
            <svg v-for="i in 5" :key="i" class="w-5 h-5" :class="i <= averageRating ? 'text-yellow-400' : 'text-gray-300'" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <span class="text-sm text-gray-600">{{ averageRating.toFixed(1) }} de 5 ({{ reviews.length }} {{ reviews.length === 1 ? 'reseña' : 'reseñas' }})</span>
        </div>

        <div v-for="review in reviews" :key="review.id" class="border-b pb-4 mb-4">
          <div class="flex items-center justify-between mb-2">
            <span class="font-medium">{{ review.customer?.name || 'Anónimo' }}</span>
            <span class="text-sm text-gray-500">{{ formatDate(review.created_at) }}</span>
          </div>
          <div class="flex mb-2">
            <svg v-for="i in 5" :key="i" class="w-4 h-4" :class="i <= review.rating ? 'text-yellow-400' : 'text-gray-300'" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <p class="text-gray-600 text-sm">{{ review.comment }}</p>
        </div>
      </div>

      <div v-else class="text-center py-8 bg-gray-50 rounded-lg">
        <p class="text-gray-500">Este producto aún no tiene reseñas. ¡Sé el primero en opinar!</p>
      </div>

      <div v-if="isLoggedIn && !hasReviewed" class="bg-gray-50 rounded-lg p-6 mt-6">
        <h3 class="font-semibold mb-4">Escribe tu reseña</h3>
        <div class="flex items-center space-x-1 mb-4">
          <button v-for="i in 5" :key="i" type="button" @click="newRating = i" class="focus:outline-none">
            <svg class="w-8 h-8 transition-colors" :class="i <= newRating ? 'text-yellow-400' : 'text-gray-300'" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </button>
        </div>
        <textarea v-model="newComment" placeholder="Comparte tu opinión sobre este producto..." class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none resize-none" rows="4" maxlength="1000"></textarea>
        <button class="mt-3 bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:opacity-50" :disabled="!newRating || !newComment || submittingReview" @click="submitReview">
          {{ submittingReview ? 'Enviando...' : 'Enviar reseña' }}
        </button>
        <p v-if="reviewSubmitted" class="mt-2 text-sm text-green-600">¡Reseña enviada para revisión!</p>
      </div>

      <div v-else-if="isLoggedIn && hasReviewed" class="bg-gray-50 rounded-lg p-6 mt-6 text-center">
        <p class="text-gray-500">Ya has reseñado este producto.</p>
      </div>
      </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const api = useApi()
const cart = useCart()
const wishlist = useWishlist()

function isWishlisted(id: number) {
  return wishlist.isWishlisted(id)
}

function toggleFavorite(product: any) {
  wishlist.toggle(product)
}

const product = ref<any>(null)
const related = ref<any[]>([])
const loading = ref(true)
const quantity = ref(1)
const selectedImage = ref(0)
const design = ref<Record<string, any>>({})

const defaultSections = ['gallery', 'info', 'buy_box', 'specs', 'attributes', 'description', 'related', 'reviews']

const activeSections = computed(() => {
  const saved = design.value?.sections
  if (!Array.isArray(saved) || !saved.length)
    return [...defaultSections]
  const enabled = saved
    .filter((s: any) => s.enabled !== false)
    .map((s: any) => s.key)

  return enabled.filter(key => defaultSections.includes(key))
})

function sectionEnabled(key: string) {
  return activeSections.value.includes(key)
}

const breadcrumbs = computed(() => [
  { text: 'Productos', to: '/products' },
  { text: product.value?.name || '' },
])

const schemaOrg = computed(() => ({
  '@context': 'https://schema.org/',
  '@type': 'Product',
  name: product.value?.name,
  description: product.value?.description_short,
  image: product.value?.images?.[0]?.url,
  sku: product.value?.sku,
  brand: { '@type': 'Brand', name: product.value?.brand?.name },
  offers: {
    '@type': 'Offer',
    price: product.value?.sale_price || product.value?.price,
    priceCurrency: 'MXN',
    availability: product.value?.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
  },
}))

useSeo({
  title: product.value?.name || 'Producto',
  description: product.value?.description_short?.substring(0, 160),
  image: product.value?.images?.[0]?.url,
  url: product.value ? `${useRuntimeConfig().public.siteUrl || 'http://localhost:3001'}/products/${product.value.slug}` : undefined,
})

useHead({
  script: computed(() => [{
    type: 'application/ld+json',
    children: JSON.stringify(schemaOrg.value),
  }]),
})

const { isLoggedIn } = useCustomerAuth()

const reviews = ref<any[]>([])
const newRating = ref(0)
const newComment = ref('')
const submittingReview = ref(false)
const reviewSubmitted = ref(false)

const averageRating = computed(() => {
  if (!reviews.value.length) return 0
  return reviews.value.reduce((sum, r) => sum + r.rating, 0) / reviews.value.length
})

const hasReviewed = computed(() => {
  return reviews.value.some((r: any) => r.customer_id)
})

const mainImage = computed(() => {
  if (product.value?.images?.length) return product.value.images[selectedImage.value]?.url
  return 'https://placehold.co/600x600/e0e0e0/666?text=Sin+imagen'
})

function addToCart() {
  if (product.value) {
    cart.addItem(product.value, quantity.value)
  }
}

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

function formatDate(date: string) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })
}

async function fetchReviews() {
  if (!product.value?.id) return
  try {
    const { data: res } = await api.get(`/products/${product.value.id}/reviews`)
    reviews.value = res.data || []
  } catch {
    reviews.value = []
  }
}

async function submitReview() {
  if (!newRating.value || !newComment.value) return
  submittingReview.value = true
  try {
    await api.post(`/products/${product.value.id}/reviews`, {
      rating: newRating.value,
      comment: newComment.value,
    })
    reviewSubmitted.value = true
    newRating.value = 0
    newComment.value = ''
  } catch {
    alert('Error al enviar la reseña. Intenta de nuevo.')
  } finally {
    submittingReview.value = false
  }
}

onMounted(async () => {
  cart.fetchServerCart()
  try {
    const { data } = await api.get(`/products/${route.params.slug}/by-slug`)
    product.value = data.data
    const { data: relatedData } = await api.get(`/products/${product.value.id}/related`)
    related.value = relatedData.data || []
    await fetchReviews()
    try {
      const { data: designData } = await api.get('/store-settings/product-design')
      if (designData?.data?.sections?.length)
        design.value = designData.data
    } catch {
      // use default sections
    }
  } catch {
    product.value = null
  } finally {
    loading.value = false
  }
})
</script>
