<script setup lang="ts">
const props = defineProps<{ product: any }>()
const emit = defineEmits(['saved'])
const api = useApi()
const loading = ref(false)
const imageUploading = ref(false)
const categories = ref<any[]>([])
const brands = ref<any[]>([])
const tags = ref<any[]>([])
const productImages = ref<any[]>([])
const imageInputRef = ref<HTMLInputElement | null>(null)

const form = reactive({
  name: '',
  sku: '',
  slug: '',
  barcode: '',
  internal_code: '',
  category_id: null as number | null,
  brand_id: null as number | null,
  status: 'draft',
  price: 0,
  sale_price: null,
  stock: 0,
  min_stock: 0,
  max_stock: 0,
  description_short: '',
  description_long: '',
  weight: 0,
  color: '',
  material: '',
  voltage: '',
  power: '',
  capacity: '',
  cost_price: null,
  distributor_price: null,
  warranty: '',
  meta_title: '',
  meta_description: '',
  meta_keywords: '',
  is_featured: false,
  tag_ids: [] as number[],
})

const FIELDS = ['name', 'sku', 'slug', 'barcode', 'internal_code', 'category_id', 'brand_id', 'status', 'price', 'sale_price', 'stock', 'min_stock', 'max_stock', 'description_short', 'description_long', 'weight', 'color', 'material', 'voltage', 'power', 'capacity', 'cost_price', 'distributor_price', 'warranty', 'meta_title', 'meta_description', 'meta_keywords', 'is_featured'] as const

onMounted(async () => {
  if (props.product) {
    for (const key of FIELDS) {
      if (props.product[key] !== undefined)
        (form as any)[key] = props.product[key]
    }
    if (props.product.tags)
      form.tag_ids = props.product.tags.map((t: any) => t.id)

    if (props.product.images) {
      productImages.value = props.product.images
    }
    else {
      // Load images from API if not included
      loadProductImages(props.product.id)
    }
  }
  try {
    const [catRes, brandRes, tagRes] = await Promise.all([
      api.get('/categories'),
      api.get('/brands'),
      api.get('/tags'),
    ])

    categories.value = catRes.data.data || []
    brands.value = brandRes.data.data || []
    tags.value = tagRes.data.data || []
  }
  catch {}
})

async function loadProductImages(productId: number) {
  try {
    const res = await api.get(`/products/${productId}/images`)

    productImages.value = res.data.data || []
  }
  catch {}
}

async function uploadImage(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file || !props.product)
    return
  if (productImages.value.length >= 5) {
    alert('Máximo 5 imágenes por producto')
    input.value = ''

    return
  }

  imageUploading.value = true

  const fd = new FormData()

  fd.append('file', file)

  try {
    const res = await api.post(`/products/${props.product.id}/images`, fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })

    productImages.value.push(res.data.data)
    input.value = ''
  }
  catch (err: any) {
    alert(err.response?.data?.message || 'Error al subir imagen')
  }
  finally {
    imageUploading.value = false
  }
}

async function deleteImage(imageId: number) {
  if (!confirm('¿Eliminar esta imagen?'))
    return
  if (!props.product)
    return

  try {
    await api.delete(`/products/${props.product.id}/images/${imageId}`)
    productImages.value = productImages.value.filter(img => img.id !== imageId)
  }
  catch (err: any) {
    alert(err.response?.data?.message || 'Error al eliminar imagen')
  }
}

function buildPayload() {
  const payload: Record<string, any> = {}
  for (const key of FIELDS)
    payload[key] = (form as any)[key]

  payload.tag_ids = form.tag_ids

  return payload
}

async function save() {
  loading.value = true
  try {
    const payload = buildPayload()
    if (props.product)
      await api.put(`/products/${props.product.id}`, payload)
    else
      await api.post('/products', payload)

    emit('saved')
  }
  catch (err: any) {
    alert(err.response?.data?.message || 'Error al guardar')
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <VForm @submit.prevent="save">
    <VRow>
      <VCol cols="6">
        <VTextField
          v-model="form.name"
          label="Nombre"
          required
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="6">
        <VTextField
          v-model="form.sku"
          label="SKU"
          required
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="6">
        <VTextField
          v-model="form.slug"
          label="Slug"
          required
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="6">
        <VTextField
          v-model="form.barcode"
          label="Código de barras"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="6">
        <VTextField
          v-model="form.internal_code"
          label="Código interno"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VSelect
          v-model="form.category_id"
          label="Categoría"
          :items="categories"
          item-title="name"
          item-value="id"
          clearable
hide-details class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VSelect
          v-model="form.brand_id"
          label="Marca"
          :items="brands"
          item-title="name"
          item-value="id"
          clearable
hide-details class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VSelect
          v-model="form.status"
          label="Estado"
          :items="['draft', 'published', 'archived']"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.price"
          label="Precio"
          type="number"
          step="0.01"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.sale_price"
          label="Precio oferta"
          type="number"
          step="0.01"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.stock"
          label="Stock"
          type="number"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.min_stock"
          label="Stock mínimo"
          type="number"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.max_stock"
          label="Stock máximo"
          type="number"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="12">
        <VTextarea
          v-model="form.description_short"
          label="Descripción corta"
          rows="2"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="12">
        <VTextarea
          v-model="form.description_long"
          label="Descripción larga"
          rows="4"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.weight"
          label="Peso (kg)"
          type="number"
          step="0.01"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.color"
          label="Color"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.material"
          label="Material"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.voltage"
          label="Voltaje"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.power"
          label="Potencia"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.capacity"
          label="Capacidad"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.cost_price"
          label="Precio costo"
          type="number"
          step="0.01"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.distributor_price"
          label="Precio distribuidor"
          type="number"
          step="0.01"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="4">
        <VTextField
          v-model="form.warranty"
          label="Garantía"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="12">
        <VTextField
          v-model="form.meta_title"
          label="Meta título (SEO)"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="12">
        <VTextarea
          v-model="form.meta_description"
          label="Meta descripción (SEO)"
          rows="2"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="12">
        <VTextField
          v-model="form.meta_keywords"
          label="Meta keywords (SEO)"
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="12">
        <VSelect
          v-model="form.tag_ids"
          label="Etiquetas"
          :items="tags"
          item-title="name"
          item-value="id"
          multiple
          chips
          closable-chips
          hide-details
          class="mb-2"
        />
      </VCol>
      <VCol cols="12">
        <VSwitch
          v-model="form.is_featured"
          label="Producto destacado"
          hide-details
        />
      </VCol>
      <VCol
        v-if="props.product"
        cols="12"
      >
        <div class="d-flex align-center justify-space-between mb-2">
          <span class="text-h6">Imágenes <span class="text-caption text-medium-emphasis">({{ productImages.length }}/5)</span></span>
          <div class="d-flex align-center gap-3">
            <span
              v-if="productImages.length >= 5"
              class="text-caption text-error"
            >Máximo 5 imágenes</span>
            <VBtn
              color="primary"
              size="small"
              prepend-icon="ri-upload-2-line"
              :disabled="productImages.length >= 5"
              @click="imageInputRef.value?.click()"
            >
              Subir imagen
            </VBtn>
          </div>
          <input
            ref="imageInputRef"
            type="file"
            accept="image/*"
            style="display:none"
            @change="uploadImage"
          >
        </div>
        <div
          v-if="productImages.length"
          class="d-flex flex-wrap ga-3 mb-4"
        >
          <VCard
            v-for="img in productImages"
            :key="img.id"
            class="pa-2"
            style="width:120px"
          >
            <VImg
              :src="img.url"
              :alt="img.alt"
              max-height="100"
              contain
              class="mb-1 rounded"
            />
            <VBtn
              icon
              color="error"
              size="x-small"
              title="Eliminar"
              @click="deleteImage(img.id)"
            >
              <VIcon icon="ri-delete-bin-line" />
            </VBtn>
          </VCard>
        </div>
        <div
          v-else
          class="text-medium-emphasis text-caption mb-4"
        >
          Sin imágenes
        </div>
      </VCol>
    </VRow>
    <VCardActions>
      <VSpacer />
      <VBtn
        variant="text"
        @click="$emit('saved')"
      >
        Cancelar
      </VBtn>
      <VBtn
        color="primary"
        type="submit"
        :loading="loading"
      >
        Guardar
      </VBtn>
    </VCardActions>
  </VForm>
</template>
