<script setup lang="ts">
const api = useApi()
const loading = ref(true)
const saving = ref(false)
const showSnackbar = ref(false)
const snackbarMsg = ref('')
const snackbarColor = ref('success')
const colorPickerTarget = ref<string | null>(null)
const showColorPicker = ref(false)

const defaults = {
  layout: 'grid',
  columns: 3,
  show_brand: true,
  show_name: true,
  show_price: true,
  show_sale_badge: true,
  show_button: true,
  show_rating: true,
  button_text: 'Ver producto',
  image_ratio: 'square',
  card_radius: 12,
  card_shadow: true,
  hover_effect: true,
  font_family: 'Inter, system-ui, sans-serif',
  background_color: '#ffffff',
  title_color: '#111827',
  brand_color: '#6b7280',
  price_color: '#ea580c',
  sale_price_color: '#16a34a',
  button_color: '#ea580c',
  button_text_color: '#ffffff',
}

const config = ref<Record<string, any>>({ ...defaults })

const fontOptions = [
  { title: 'Inter (Default)', value: 'Inter, system-ui, sans-serif' },
  { title: 'System UI', value: 'system-ui, -apple-system, sans-serif' },
  { title: 'Arial', value: 'Arial, Helvetica, sans-serif' },
  { title: 'Georgia', value: 'Georgia, Times New Roman, serif' },
  { title: 'Roboto', value: 'Roboto, sans-serif' },
  { title: 'Open Sans', value: 'Open Sans, sans-serif' },
  { title: 'Montserrat', value: 'Montserrat, sans-serif' },
  { title: 'Poppins', value: 'Poppins, sans-serif' },
]

const imageRatioOptions = [
  { title: 'Cuadrada', value: 'square' },
  { title: 'Vertical', value: 'portrait' },
  { title: 'Horizontal', value: 'landscape' },
]

const colorKeys: Array<{ key: string; label: string }> = [
  { key: 'background_color', label: 'Fondo de tarjeta' },
  { key: 'title_color', label: 'Título' },
  { key: 'brand_color', label: 'Marca' },
  { key: 'price_color', label: 'Precio' },
  { key: 'sale_price_color', label: 'Precio oferta' },
  { key: 'button_color', label: 'Botón' },
  { key: 'button_text_color', label: 'Texto del botón' },
]

const sampleProduct = {
  id: 1,
  name: 'Taladro Percutor 13mm 800W',
  slug: 'taladro-percutor-13mm-800w',
  sku: 'TAL-800',
  price: 285000,
  sale_price: 245000,
  brand: { name: 'Truper' },
  category: { name: 'Herramientas' },
  stock: 24,
  rating: 4.5,
  reviews_count: 12,
  images: [
    { url: 'https://placehold.co/600x600/e0e0e0/666?text=Taladro' },
    { url: 'https://placehold.co/600x600/e0e0e0/666?text=Taladro+2' },
  ],
}

const aspectRatioStyle = computed(() => {
  const ratios: Record<string, string> = {
    square: '1 / 1',
    portrait: '3 / 4',
    landscape: '4 / 3',
  }

  return { aspectRatio: ratios[config.value.image_ratio] || '1 / 1' }
})

const cardStyle = computed(() => ({
  fontFamily: config.value.font_family,
  backgroundColor: config.value.background_color,
  borderRadius: `${config.value.card_radius}px`,
  boxShadow: config.value.card_shadow ? '0 1px 3px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.08)' : 'none',
}))

function discountPercent() {
  const p = Number(sampleProduct.price)
  const s = Number(sampleProduct.sale_price)
  if (!s || !p)
    return 0

  return Math.round((1 - s / p) * 100)
}

function formatPrice(val: number) {
  return (val || 0).toLocaleString('es-CO', { minimumFractionDigits: 0 })
}

function onColorPickerUpdate(v: any) {
  if (colorPickerTarget.value)
    config.value[colorPickerTarget.value] = typeof v === 'string' ? v : v.hex
}

function openColorPicker(key: string) {
  colorPickerTarget.value = key
  showColorPicker.value = true
}

function getColor(key: string): string {
  return config.value[key] || '#000000'
}

async function load() {
  loading.value = true
  try {
    const res = await api.get('/store-settings/product-card')
    if (res.data?.data)
      config.value = { ...defaults, ...res.data.data }
  }
  catch {
    config.value = { ...defaults }
  }
  finally {
    loading.value = false
  }
}

async function save() {
  saving.value = true
  try {
    await api.put('/store-settings/product-card', { value: config.value })
    snackbarMsg.value = 'Diseño de tarjeta guardado'
    snackbarColor.value = 'success'
  }
  catch {
    snackbarMsg.value = 'Error al guardar el diseño'
    snackbarColor.value = 'error'
  }
  finally {
    saving.value = false
    showSnackbar.value = true
  }
}

function reset() {
  config.value = { ...defaults }
}

onMounted(load)
</script>

<template>
  <div>
    <VRow>
      <VCol
        cols="12"
        md="5"
        lg="4"
      >
        <VCard class="mb-4">
          <VCardTitle class="d-flex align-center">
            <VIcon start>
              ri-settings-3-line
            </VIcon>
            Opciones de la tarjeta
          </VCardTitle>
          <VDivider />
          <VCardText>
            <VSelect
              v-model="config.layout"
              label="Disposición"
              :items="[
                { title: 'Rejilla (grid)', value: 'grid' },
                { title: 'Lista', value: 'list' },
              ]"
              item-title="title"
              item-value="value"
              density="compact"
              hide-details
              class="mb-3"
            />
            <VSlider
              v-model="config.columns"
              label="Columnas en escritorio"
              min="2"
              max="6"
              step="1"
              thumb-label
              density="compact"
              class="mb-3"
            />
            <VSelect
              v-model="config.image_ratio"
              label="Proporción de imagen"
              :items="imageRatioOptions"
              item-title="title"
              item-value="value"
              density="compact"
              hide-details
              class="mb-3"
            />
            <VSelect
              v-model="config.font_family"
              label="Tipografía"
              :items="fontOptions"
              item-title="title"
              item-value="value"
              density="compact"
              hide-details
              class="mb-3"
            />
            <VSlider
              v-model="config.card_radius"
              label="Radio de esquinas (px)"
              min="0"
              max="32"
              step="1"
              thumb-label
              density="compact"
              class="mb-3"
            />
            <VDivider class="mb-3" />
            <div class="text-subtitle-2 font-weight-bold mb-1">
              Mostrar en la tarjeta
            </div>
            <VSwitch
              v-model="config.show_brand"
              label="Marca"
              density="compact"
              hide-details
              class="mb-1"
            />
            <VSwitch
              v-model="config.show_name"
              label="Nombre del producto"
              density="compact"
              hide-details
              class="mb-1"
            />
            <VSwitch
              v-model="config.show_price"
              label="Precio"
              density="compact"
              hide-details
              class="mb-1"
            />
            <VSwitch
              v-model="config.show_sale_badge"
              label="Insignia de descuento"
              density="compact"
              hide-details
              class="mb-1"
            />
            <VSwitch
              v-model="config.show_rating"
              label="Calificación (estrellas)"
              density="compact"
              hide-details
              class="mb-1"
            />
            <VSwitch
              v-model="config.show_button"
              label="Botón de acción"
              density="compact"
              hide-details
              class="mb-3"
            />
            <VTextField
              v-model="config.button_text"
              label="Texto del botón"
              density="compact"
              hide-details
              class="mb-3"
            />
            <VDivider class="mb-3" />
            <div class="text-subtitle-2 font-weight-bold mb-1">
              Estilo
            </div>
            <VSwitch
              v-model="config.card_shadow"
              label="Sombra"
              density="compact"
              hide-details
              class="mb-1"
            />
            <VSwitch
              v-model="config.hover_effect"
              label="Efecto al pasar el cursor"
              density="compact"
              hide-details
              class="mb-3"
            />
            <VRow>
              <VCol
                v-for="c in colorKeys"
                :key="c.key"
                cols="12"
              >
                <div class="d-flex align-center gap-3">
                  <div
                    class="color-swatch"
                    :style="{ backgroundColor: config[c.key] }"
                    @click="openColorPicker(c.key)"
                  />
                  <VTextField
                    :model-value="config[c.key]"
                    :label="c.label"
                    variant="outlined"
                    density="compact"
                    hide-details
                    class="flex-grow-1"
                    @update:model-value="(v: string) => (config[c.key] = v)"
                  />
                </div>
              </VCol>
            </VRow>
          </VCardText>
          <VCardActions>
            <VBtn
              variant="text"
              @click="reset"
            >
              Restablecer
            </VBtn>
            <VSpacer />
            <VBtn
              color="primary"
              :loading="saving"
              prepend-icon="ri-save-line"
              @click="save"
            >
              Guardar diseño
            </VBtn>
          </VCardActions>
        </VCard>
      </VCol>

      <VCol
        cols="12"
        md="7"
        lg="8"
      >
        <VCard>
          <VCardTitle class="d-flex align-center">
            <VIcon start>
              ri-eye-line
            </VIcon>
            Vista previa en vivo
          </VCardTitle>
          <VDivider />
          <VCardText
            class="preview-area"
            :style="{ fontFamily: config.font_family }"
          >
            <div
              v-if="config.layout === 'grid'"
              class="preview-grid"
              :style="{ '--cols': Math.min(config.columns, 6) }"
            >
              <div
                v-for="n in Math.min(config.columns, 4)"
                :key="n"
                class="product-card"
                :style="cardStyle"
              >
                <div
                  class="card-image"
                  :style="aspectRatioStyle"
                >
                  <img
                    :src="sampleProduct.images[0].url"
                    :alt="sampleProduct.name"
                  >
                  <div
                    v-if="config.show_sale_badge && sampleProduct.sale_price"
                    class="sale-badge"
                  >
                    -{{ discountPercent() }}%
                  </div>
                </div>
                <div class="card-body">
                  <div
                    v-if="config.show_brand"
                    class="card-brand"
                    :style="{ color: config.brand_color }"
                  >
                    {{ sampleProduct.brand.name }}
                  </div>
                  <h3
                    v-if="config.show_name"
                    class="card-name"
                    :style="{ color: config.title_color }"
                  >
                    {{ sampleProduct.name }}
                  </h3>
                  <div
                    v-if="config.show_rating"
                    class="card-rating"
                  >
                    <span
                      v-for="i in 5"
                      :key="i"
                      :class="i <= Math.round(sampleProduct.rating) ? 'star filled' : 'star'"
                    >★</span>
                    <span class="rating-count">{{ sampleProduct.rating }}</span>
                  </div>
                  <div
                    v-if="config.show_price"
                    class="card-prices"
                  >
                    <span
                      v-if="sampleProduct.sale_price"
                      class="sale-price"
                      :style="{ color: config.sale_price_color }"
                    >
                      ${{ formatPrice(sampleProduct.sale_price) }}
                    </span>
                    <span
                      :class="sampleProduct.sale_price ? 'old-price' : 'regular-price'"
                      :style="{ color: sampleProduct.sale_price ? config.brand_color : config.price_color }"
                    >
                      ${{ formatPrice(sampleProduct.price) }}
                    </span>
                  </div>
                  <button
                    v-if="config.show_button"
                    class="card-button"
                    :style="{ backgroundColor: config.button_color, color: config.button_text_color }"
                  >
                    {{ config.button_text }}
                  </button>
                </div>
              </div>
            </div>

            <div
              v-else
              class="preview-list"
            >
              <div
                v-for="n in 3"
                :key="n"
                class="product-card-list"
                :style="cardStyle"
              >
                <div
                  class="card-image"
                  :style="aspectRatioStyle"
                >
                  <img
                    :src="sampleProduct.images[0].url"
                    :alt="sampleProduct.name"
                  >
                </div>
                <div class="card-body">
                  <div
                    v-if="config.show_brand"
                    class="card-brand"
                    :style="{ color: config.brand_color }"
                  >
                    {{ sampleProduct.brand.name }}
                  </div>
                  <h3
                    v-if="config.show_name"
                    class="card-name"
                    :style="{ color: config.title_color }"
                  >
                    {{ sampleProduct.name }}
                  </h3>
                  <div
                    v-if="config.show_price"
                    class="card-prices"
                  >
                    <span
                      v-if="sampleProduct.sale_price"
                      class="sale-price"
                      :style="{ color: config.sale_price_color }"
                    >
                      ${{ formatPrice(sampleProduct.sale_price) }}
                    </span>
                    <span
                      :class="sampleProduct.sale_price ? 'old-price' : 'regular-price'"
                      :style="{ color: sampleProduct.sale_price ? config.brand_color : config.price_color }"
                    >
                      ${{ formatPrice(sampleProduct.price) }}
                    </span>
                  </div>
                  <button
                    v-if="config.show_button"
                    class="card-button"
                    :style="{ backgroundColor: config.button_color, color: config.button_text_color }"
                  >
                    {{ config.button_text }}
                  </button>
                </div>
              </div>
            </div>
          </VCardText>
        </VCard>
      </VCol>
    </VRow>

    <VDialog
      v-model="showColorPicker"
      max-width="350"
    >
      <VCard>
        <VCardText class="pa-4">
          <VColorPicker
            :model-value="colorPickerTarget ? getColor(colorPickerTarget) : '#000000'"
            mode="hex"
            width="300"
            @update:model-value="onColorPickerUpdate($event)"
          />
          <div class="d-flex justify-end mt-3">
            <VBtn
              variant="text"
              @click="showColorPicker = false"
            >
              Cerrar
            </VBtn>
          </div>
        </VCardText>
      </VCard>
    </VDialog>

    <VSnackbar
      v-model="showSnackbar"
      :color="snackbarColor"
      location="top"
      timeout="2500"
    >
      {{ snackbarMsg }}
    </VSnackbar>
  </div>
</template>

<style scoped>
.preview-area {
  background: #f3f4f6;
  min-height: 400px;
  border-radius: 8px;
}
.preview-grid {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: 16px;
}
.product-card {
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.product-card:hover {
  transform: v-bind(config.hover_effect ? 'translateY(-4px)' : 'none');
}
.product-card .card-image {
  position: relative;
  overflow: hidden;
  background: #e5e7eb;
}
.product-card .card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.sale-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  background: #dc2626;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
}
.card-body {
  padding: 12px;
}
.card-brand {
  font-size: 12px;
  margin-bottom: 2px;
}
.card-name {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  margin: 0 0 6px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-rating {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-bottom: 6px;
}
.star {
  color: #d1d5db;
  font-size: 14px;
}
.star.filled {
  color: #f59e0b;
}
.rating-count {
  margin-left: 4px;
  font-size: 12px;
  color: #6b7280;
}
.card-prices {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sale-price {
  font-size: 16px;
  font-weight: 700;
}
.old-price {
  font-size: 12px;
  text-decoration: line-through;
}
.regular-price {
  font-size: 16px;
  font-weight: 700;
}
.card-button {
  margin-top: 10px;
  width: 100%;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}
.card-button:hover {
  opacity: 0.9;
}
.preview-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.product-card-list {
  display: flex;
  gap: 16px;
  padding: 12px;
  overflow: hidden;
}
.product-card-list .card-image {
  flex: 0 0 160px;
  max-width: 160px;
  overflow: hidden;
  border-radius: 8px;
  background: #e5e7eb;
}
.product-card-list .card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.product-card-list .card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.product-card-list .card-button {
  width: auto;
  align-self: flex-start;
  padding: 8px 20px;
}
.color-swatch {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  cursor: pointer;
  flex-shrink: 0;
}
@media (max-width: 960px) {
  .preview-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
