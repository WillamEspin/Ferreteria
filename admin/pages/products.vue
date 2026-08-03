<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const api = useApi()

const { confirm } = useConfirmDialog()

const productSearch = ref('')
const products = ref<any[]>([])
const dialogProduct = ref(false)
const editingProduct = ref<any>(null)

async function loadProducts() {
  try {
    const params: any = { per_page: 50 }
    if (productSearch.value)
      params.search = productSearch.value
    const { data } = await api.get('/products', { params })

    products.value = data.data || []
  }
  catch { products.value = [] }
}

function openCreateProduct() {
  editingProduct.value = null
  dialogProduct.value = true
}

async function openEditProduct(p: any) {
  const ok = await confirm({ title: 'Editar producto', message: `¿Deseas editar el producto <strong>"${p.name}"</strong>?`, confirmText: 'Editar', color: 'primary', icon: 'ri-edit-line' })
  if (!ok)
    return
  editingProduct.value = p

  // Espera a que el diálogo de confirmación termine de cerrarse antes de abrir el de edición
  await nextTick()
  dialogProduct.value = true
}

function onProductSaved() {
  dialogProduct.value = false
  editingProduct.value = null
  loadProducts()
}

async function duplicateProduct(p: any) {
  const ok = await confirm({ title: 'Duplicar producto', message: `¿Deseas duplicar el producto <strong>"${p.name}"</strong>?`, confirmText: 'Duplicar', color: 'primary', icon: 'ri-file-copy-line' })
  if (!ok)
    return
  const payload = { ...p, name: `${p.name} (copia)`, slug: `${p.slug}-copia-${Date.now()}`, sku: `${p.sku}-COPY` }

  delete payload.id
  delete payload.created_at
  delete payload.updated_at
  delete payload.brand
  delete payload.category
  delete payload.images
  delete payload.tags
  delete payload.variants

  await api.post('/products', payload)
  loadProducts()
}

async function removeProduct(p: any) {
  const ok = await confirm({ title: 'Eliminar producto', message: `¿Eliminar <strong>"${p.name}"</strong>?`, confirmText: 'Eliminar', color: 'error', icon: 'ri-delete-bin-line' })
  if (ok) {
    await api.delete(`/products/${p.id}`)
    loadProducts()
  }
}

function formatPrice(val: number) {
  return (val || 0).toLocaleString('es-CO', { maximumFractionDigits: 0 })
}

onMounted(() => {
  loadProducts()
})
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardTitle class="d-flex align-center">
          <span class="text-h5">Gestión de Productos</span>
          <VSpacer />
          <VTextField
            v-model="productSearch"
            density="compact"
            placeholder="Buscar..."
            prepend-inner-icon="ri-search-line"
            variant="outlined"
            hide-details
            clearable
            style="max-width: 250px"
            class="me-2"
            @update:model-value="loadProducts"
          />
          <VBtn
            color="primary"
            prepend-icon="ri-add-line"
            @click="openCreateProduct"
          >
            Nuevo
          </VBtn>
        </VCardTitle>
        <VCardText>
          <VTable density="compact">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Marca</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Estado</th>
                <th class="text-center">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="p in products"
                :key="p.id"
              >
                <td><code>{{ p.sku }}</code></td>
                <td>{{ p.name }}</td>
                <td>{{ p.category?.name || '-' }}</td>
                <td>{{ p.brand?.name || '-' }}</td>
                <td>${{ formatPrice(p.price) }}</td>
                <td>
                  <VChip
                    :color="p.stock <= (p.min_stock || 0) ? 'error' : 'success'"
                    size="x-small"
                    label
                  >
                    {{ p.stock }}
                  </VChip>
                </td>
                <td>
                  <VChip
                    :color="p.status === 'published' ? 'success' : 'warning'"
                    size="x-small"
                    label
                  >
                    {{ p.status }}
                  </VChip>
                </td>
                <td class="text-center">
                  <VBtn
                    icon="ri-edit-line"
                    size="x-small"
                    variant="text"
                    @click="openEditProduct(p)"
                  />
                  <VBtn
                    icon="ri-file-copy-line"
                    size="x-small"
                    variant="text"
                    @click="duplicateProduct(p)"
                  />
                  <VBtn
                    icon="ri-delete-bin-line"
                    size="x-small"
                    variant="text"
                    color="error"
                    @click="removeProduct(p)"
                  />
                </td>
              </tr>
              <tr v-if="!products.length">
                <td
                  colspan="8"
                  class="text-center text-medium-emphasis py-6"
                >
                  No hay productos
                </td>
              </tr>
            </tbody>
          </VTable>
        </VCardText>
      </VCard>
    </VCol>

    <!-- PRODUCT FORM DIALOG -->
    <VCol cols="12">
      <VDialog
        v-model="dialogProduct"
        max-width="800"
        scrollable
      >
        <VCard>
          <VCardTitle>{{ editingProduct ? 'Editar' : 'Nuevo' }} Producto</VCardTitle>
          <VCardText>
            <ProductForm
              :key="editingProduct?.id || 'new'"
              :product="editingProduct"
              @saved="onProductSaved"
            />
          </VCardText>
        </VCard>
      </VDialog>
    </VCol>
  </VRow>
</template>
