<script setup lang="ts">
import { nextTick } from 'vue'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { confirm } = useConfirmDialog()
const api = useApi()
const search = ref('')
const dialog = ref(false)
const editing = ref<any>(null)
const categories = ref<any[]>([])
const filteredCategories = ref<any[]>([])
const parentOptions = ref<any[]>([])

const reservedRoutes = [
  'products',
  'product',
  'categories',
  'category',
  'brands',
  'brand',
  'cart',
  'checkout',
  'orders',
  'order',
  'offers',
  'offer',
  'contact',
  'search',
  'account',
  'profile',
  'login',
  'register',
  'wishlist',
  'compare',
  'promotions',
  'promotion',
  'blog',
  'post',
  'page',
  'api',
  'admin',
  'auth',
  'customer',
  'customers',
  'tags',
  'tag',
  'coupons',
  'coupon',
  'reviews',
  'review',
  'inicio',
  'home',
  'tienda',
  'shop',
  'productos',
  'marcas',
  'categorias',
  'carrito',
  'pedidos',
  'ofertas',
  'perfil',
  'cuenta',
  'buscar',
]

function isReservedRoute(slug: string): boolean {
  return reservedRoutes.includes(slug.toLowerCase())
}

const form = reactive({ name: '', slug: '', description: '', parent_id: null, icon: '', image: '', is_active: true, show_in_menu: true })
const slugWarning = ref('')
const imageInputRef = ref<HTMLInputElement | null>(null)
const imageUploading = ref(false)

function onSlugUpdate(val: string) {
  form.slug = val
  slugWarning.value = isReservedRoute(val) ? `El slug "${val}" está reservado por el sistema` : ''
}

async function loadCategories() {
  try {
    const { data } = await api.get('/categories')

    categories.value = data.data || []
    filterCategories()
    flattenForParents(data.data || [])
  }
  catch { categories.value = [] }
}

function filterCategories() {
  if (!search.value) {
    filteredCategories.value = categories.value

    return
  }
  const term = search.value.toLowerCase()

  filteredCategories.value = categories.value.filter(c =>
    c.name.toLowerCase().includes(term) || c.slug?.toLowerCase().includes(term),
  )
}

function flattenForParents(items: any[], prefix = '') {
  for (const item of items) {
    parentOptions.value.push({ ...item, name: prefix + item.name })
    if (item.children)
      flattenForParents(item.children, `${prefix}-- `)
  }
}

async function onImageChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file)
    return
  imageUploading.value = true
  try {
    const fd = new FormData()

    fd.append('file', file)

    const { data } = await api.post('/categories/upload-image', fd)

    form.image = data.data.url
  }
  catch {
    // ignore
  }
  finally {
    imageUploading.value = false
    input.value = ''
  }
}

function openCreate() {
  editing.value = null
  Object.assign(form, { name: '', slug: '', description: '', parent_id: null, icon: '', image: '', is_active: true, show_in_menu: true })
  slugWarning.value = ''
  dialog.value = true
}

async function edit(item: any) {
  const ok = await confirm({ title: 'Editar categoría', message: `¿Deseas editar la categoría <strong>"${item.name}"</strong>?`, confirmText: 'Editar', color: 'primary', icon: 'ri-edit-line' })
  if (!ok)
    return
  editing.value = item
  Object.assign(form, { name: item.name, slug: item.slug, description: item.description || '', parent_id: item.parent_id, icon: item.icon || '', image: item.image || '', is_active: item.is_active, show_in_menu: item.show_in_menu })
  await nextTick()
  dialog.value = true
}

async function duplicate(item: any) {
  const ok = await confirm({ title: 'Duplicar categoría', message: `¿Deseas duplicar la categoría <strong>"${item.name}"</strong>?`, confirmText: 'Duplicar', color: 'primary', icon: 'ri-file-copy-line' })
  if (!ok)
    return

  const payload = {
    name: `${item.name} (copia)`,
    slug: `${item.slug}-copia-${Date.now()}`,
    description: item.description || '',
    parent_id: item.parent_id,
    icon: item.icon || '',
    image: item.image || '',
    is_active: item.is_active,
    show_in_menu: item.show_in_menu,
  }

  await api.post('/categories', payload)
  loadCategories()
}

async function remove(item: any) {
  const ok = await confirm({ title: 'Eliminar categoría', message: `¿Eliminar <strong>"${item.name}"</strong>?`, confirmText: 'Eliminar', color: 'error' })
  if (ok) {
    await api.delete(`/categories/${item.id}`)
    loadCategories()
  }
}

async function save() {
  if (editing.value)
    await api.put(`/categories/${editing.value.id}`, form)
  else
    await api.post('/categories', form)

  dialog.value = false
  editing.value = null
  Object.assign(form, { name: '', slug: '', description: '', parent_id: null, icon: '', image: '', is_active: true, show_in_menu: true })
  loadCategories()
}

onMounted(loadCategories)
watch(search, filterCategories)
</script>

<template>
  <div>
    <VCard>
      <VCardTitle class="d-flex align-center">
        <span class="text-h5">Categorías</span>
        <VSpacer />
        <VTextField
          v-model="search"
          prepend-inner-icon="ri-search-line"
          label="Buscar..."
          density="compact"
          hide-details
          clearable
          class="me-2"
          style="max-width: 250px"
        />
        <VBtn
          color="primary"
          prepend-icon="ri-add-line"
          @click="openCreate"
        >
          Nueva Categoría
        </VBtn>
      </VCardTitle>
      <VCardText>
        <VTreeview
          :items="filteredCategories"
          item-title="name"
          item-children="children"
          return-object
        >
          <template #prepend="{ item }">
            <VIcon
              v-if="item.icon"
              :icon="item.icon"
              class="me-2"
            />
            <VIcon
              v-else
              icon="ri-shape-line"
              class="me-2"
            />
          </template>
          <template #append="{ item }">
            <VChip
              size="x-small"
              label
              class="me-2"
            >
              {{ item.products_count || 0 }} productos
            </VChip>
            <VBtn
              icon="ri-edit-line"
              size="x-small"
              variant="text"
              @click="edit(item)"
            />
            <VBtn
              icon="ri-file-copy-line"
              size="x-small"
              variant="text"
              @click="duplicate(item)"
            />
            <VBtn
              icon="ri-delete-bin-line"
              size="x-small"
              variant="text"
              color="error"
              @click="remove(item)"
            />
          </template>
        </VTreeview>
      </VCardText>
    </VCard>

    <VDialog
      v-model="dialog"
      max-width="500"
    >
      <VCard>
        <VCardTitle>{{ editing ? 'Editar' : 'Nueva' }} Categoría</VCardTitle>
        <VCardText>
          <VTextField
            v-model="form.name"
            label="Nombre"
            hide-details
            class="mb-2"
          />
          <div class="d-flex align-center gap-4 mb-2">
            <VAvatar
              :color="form.image ? undefined : 'primary'"
              :variant="form.image ? undefined : 'tonal'"
              size="72"
              rounded
            >
              <VImg
                v-if="form.image"
                :src="form.image"
              />
              <VIcon
                v-else
                icon="ri-image-line"
                size="32"
              />
            </VAvatar>
            <div>
              <VBtn
                size="small"
                variant="tonal"
                :loading="imageUploading"
                prepend-icon="ri-upload-2-line"
                @click="imageInputRef?.click()"
              >
                Subir imagen
              </VBtn>
              <VBtn
                v-if="form.image"
                size="small"
                variant="text"
                color="error"
                class="ms-2"
                @click="form.image = ''"
              >
                Quitar
              </VBtn>
              <input
                ref="imageInputRef"
                type="file"
                accept="image/*"
                style="display: none"
                @change="onImageChange"
              >
            </div>
          </div>
          <VTextField
            v-model="form.slug"
            label="Slug"
            hide-details
            class="mb-2"
            @update:model-value="onSlugUpdate"
          />
          <VAlert
            v-if="slugWarning"
            type="warning"
            variant="tonal"
            density="compact"
            class="mt-1 mb-2"
            dismissible
            @update:model-value="slugWarning = ''"
          >
            {{ slugWarning }}
          </VAlert>
          <VTextarea
            v-model="form.description"
            label="Descripción"
            hide-details
            class="mb-2"
            rows="3"
          />
          <VSelect
            v-model="form.parent_id"
            label="Categoría padre"
            :items="parentOptions"
            item-title="name"
            item-value="id"
            clearable
            hide-details
            class="mb-2"
          />
          <VSwitch
            v-model="form.is_active"
            label="Activa"
            hide-details
            class="mb-2"
          />
          <VSwitch
            v-model="form.show_in_menu"
            label="Mostrar en menú"
            hide-details
          />
        </VCardText>
        <VCardActions>
          <VSpacer />
          <VBtn
            variant="text"
            @click="dialog = false"
          >
            Cancelar
          </VBtn>
          <VBtn
            color="primary"
            @click="save"
          >
            Guardar
          </VBtn>
        </VCardActions>
      </VCard>
    </VDialog>
  </div>
</template>
