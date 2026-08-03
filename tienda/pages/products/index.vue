<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <StoreBreadcrumb :config="{ home_text: 'Inicio', items: [{ text: 'Productos' }] }" />
    <div class="flex gap-8">
      <!-- Filters Sidebar -->
      <aside class="w-64 flex-shrink-0">
        <div class="bg-white rounded-lg shadow-sm p-4 space-y-6">
          <div>
            <h3 class="font-semibold mb-3">Categorías</h3>
            <div v-for="cat in categories" :key="cat.id" class="mb-1">
              <button
                class="text-sm text-gray-600 hover:text-orange-600 w-full text-left"
                :class="{ 'text-orange-600 font-medium': selectedCategory === cat.id }"
                @click="toggleFilter('category_id', cat.id)"
              >
                {{ cat.name }}
              </button>
              <div v-if="cat.children?.length" class="ml-3 mt-1">
                <button
                  v-for="child in cat.children"
                  :key="child.id"
                  class="text-sm text-gray-500 hover:text-orange-600 w-full text-left block mb-1"
                  :class="{ 'text-orange-600 font-medium': selectedCategory === child.id }"
                  @click="toggleFilter('category_id', child.id)"
                >
                  {{ child.name }}
                </button>
              </div>
            </div>
          </div>
          <div>
            <h3 class="font-semibold mb-3">Precio</h3>
            <div class="space-y-2">
              <input v-model.number="priceMin" type="number" placeholder="Mín" class="w-full px-3 py-1.5 text-sm border border-gray-300 rounded" />
              <input v-model.number="priceMax" type="number" placeholder="Máx" class="w-full px-3 py-1.5 text-sm border border-gray-300 rounded" />
              <button class="w-full text-sm bg-orange-600 text-white py-1.5 rounded hover:bg-orange-700" @click="applyPriceFilter">Aplicar</button>
            </div>
          </div>
          <div v-if="brands.length">
            <h3 class="font-semibold mb-3">Marcas</h3>
            <div v-for="brand in brands" :key="brand.id" class="mb-1">
              <label class="flex items-center space-x-2 text-sm cursor-pointer">
                <input type="checkbox" :checked="selectedBrand === brand.id" class="rounded border-gray-300 text-orange-600" @change="toggleFilter('brand_id', brand.id)" />
                <span>{{ brand.name }}</span>
              </label>
            </div>
          </div>
          <button class="w-full text-sm text-gray-500 hover:text-orange-600 py-2 border border-dashed border-gray-300 rounded" @click="clearFilters">Limpiar filtros</button>
        </div>
      </aside>

      <!-- Product Grid -->
      <div class="flex-1">
        <div class="flex items-center justify-between mb-6">
          <p class="text-sm text-gray-500">{{ pagination.total }} producto(s)</p>
          <select v-model="sortBy" class="text-sm border border-gray-300 rounded px-3 py-1.5" @change="loadProducts">
            <option value="created_at">Más recientes</option>
            <option value="price">Precio: menor a mayor</option>
            <option value="-price">Precio: mayor a menor</option>
            <option value="name">Nombre A-Z</option>
          </select>
        </div>

        <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="i in 6" :key="i" class="bg-white rounded-lg shadow-sm p-4 animate-pulse">
            <div class="bg-gray-200 h-48 rounded mb-4" />
            <div class="bg-gray-200 h-4 w-3/4 rounded mb-2" />
            <div class="bg-gray-200 h-4 w-1/2 rounded mb-4" />
            <div class="bg-gray-200 h-6 w-1/3 rounded" />
          </div>
        </div>

        <div v-else class="product-grid grid grid-cols-1 sm:grid-cols-2 gap-6" :style="{ '--card-cols': columns }">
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
              <button
                type="button"
                class="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow hover:scale-110 transition-transform"
                :title="isWishlisted(product.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'"
                @click.prevent.stop="toggleFavorite(product)"
              >
                <svg
                  class="w-4 h-4 transition-colors"
                  :class="isWishlisted(product.id) ? 'text-red-500' : 'text-gray-400'"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </button>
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

        <div v-if="!loading && !products.length" class="text-center py-16">
          <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <p class="text-gray-500">No se encontraron productos</p>
        </div>

        <!-- Pagination -->
        <div v-if="pagination.last_page > 1" class="flex justify-center mt-8">
          <div class="flex space-x-2">
            <button :disabled="pagination.current_page <= 1" class="px-3 py-1.5 text-sm border rounded hover:bg-gray-100 disabled:opacity-50" @click="goToPage(pagination.current_page - 1)">Anterior</button>
            <button v-for="page in pagination.last_page" :key="page" :class="['px-3 py-1.5 text-sm border rounded', page === pagination.current_page ? 'bg-orange-600 text-white border-orange-600' : 'hover:bg-gray-100']" @click="goToPage(page)">{{ page }}</button>
            <button :disabled="pagination.current_page >= pagination.last_page" class="px-3 py-1.5 text-sm border rounded hover:bg-gray-100 disabled:opacity-50" @click="goToPage(pagination.current_page + 1)">Siguiente</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()

useSeo({ title: 'Productos', description: 'Explora nuestro catálogo de productos para ferretería y construcción.' })

const wishlist = useWishlist()

function isWishlisted(id: number) {
  return wishlist.isWishlisted(id)
}

function toggleFavorite(product: any) {
  wishlist.toggle(product)
}

const selectedCategory = ref<number | null>(null)
const selectedBrand = ref<number | null>(null)
const priceMin = ref<number | null>(null)
const priceMax = ref<number | null>(null)
const sortBy = ref('created_at')
const currentPage = ref(1)

const route = useRoute()

const queryParams = computed(() => {
  const params: Record<string, any> = { per_page: 12, page: currentPage.value, sort_by: sortBy.value.replace('-', ''), sort_order: sortBy.value.startsWith('-') ? 'asc' : 'desc' }
  if (route.query.search) params.search = route.query.search
  if (route.query.category) params.category_id = route.query.category
  if (selectedCategory.value) params.category_id = selectedCategory.value
  if (selectedBrand.value) params.brand_id = selectedBrand.value
  if (priceMin.value) params.min_price = priceMin.value
  if (priceMax.value) params.max_price = priceMax.value
  return params
})

const { data: productsData, pending: loading } = await useAsyncData(
  'products',
  () => $fetch(`${config.public.apiBaseUrl}/products`, { params: queryParams.value }),
  { watch: [queryParams] }
)

const { data: categoriesData } = await useAsyncData('product-categories', () => $fetch(`${config.public.apiBaseUrl}/categories`))
const { data: brandsData } = await useAsyncData('product-brands', () => $fetch(`${config.public.apiBaseUrl}/brands/active`))

const { data: cardConfigData } = await useAsyncData('product-card-config', () =>
  $fetch(`${config.public.apiBaseUrl}/store-settings/product-card`).catch(() => ({ data: null }))
)

const cardConfig = computed(() => ({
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
  ...(cardConfigData.value?.data || {}),
}))

const products = computed(() => productsData.value?.data || [])
const pagination = computed(() => productsData.value?.meta || { current_page: 1, last_page: 1, total: 0 })
const categories = computed(() => categoriesData.value?.data || [])
const brands = computed(() => brandsData.value?.data || [])

const imageRatio = computed(() => {
  const ratios: Record<string, string> = { square: '1 / 1', portrait: '3 / 4', landscape: '4 / 3' }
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
  fontFamily: cardConfig.value.font_family || 'inherit',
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

function toggleFilter(field: string, value: number) {
  if (field === 'category_id') {
    selectedCategory.value = selectedCategory.value === value ? null : value
  } else if (field === 'brand_id') {
    selectedBrand.value = selectedBrand.value === value ? null : value
  }
  currentPage.value = 1
}

function applyPriceFilter() {
  currentPage.value = 1
}

function clearFilters() {
  selectedCategory.value = null
  selectedBrand.value = null
  priceMin.value = null
  priceMax.value = null
  currentPage.value = 1
}

function goToPage(page: number) {
  currentPage.value = page
}

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}
</script>

<style scoped>
@media (min-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(var(--card-cols), minmax(0, 1fr));
  }
}
</style>
