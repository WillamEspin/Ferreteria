<script setup lang="ts">
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { confirm } = useConfirmDialog()
const api = useApi()
const loading = ref(true)
const saving = ref(false)
const errorMsg = ref('')
const showSnackbar = ref(false)
const snackbarColor = ref('error')
const colorPickerTarget = ref<string | null>(null)
const showColorPicker = ref(false)

const config = ref({
  logo: { url: '', width: 180, height: 60 },
  site_name: 'Ferretería',
  font_family: 'Inter, system-ui, sans-serif',
  background_color: '#ffffff',
  text_color: '#374151',
  hover_color: '#ff6f00',
  is_sticky: true,
  show_search: true,
  layout: 'centered',
  navigation: [] as Array<{ label: string; slug: string; link: string; order: number }>,
})

const slugWarnings = ref<Record<number, string>>({})

const fontOptions = [
  { title: 'Inter (Default)', value: 'Inter, system-ui, sans-serif' },
  { title: 'System UI', value: 'system-ui, -apple-system, sans-serif' },
  { title: 'Arial', value: 'Arial, Helvetica, sans-serif' },
  { title: 'Georgia', value: 'Georgia, Times New Roman, serif' },
  { title: 'Roboto', value: 'Roboto, sans-serif' },
  { title: 'Open Sans', value: 'Open Sans, sans-serif' },
  { title: 'Montserrat', value: 'Montserrat, sans-serif' },
  { title: 'Playfair Display', value: 'Playfair Display, serif' },
  { title: 'Poppins', value: 'Poppins, sans-serif' },
]

const layoutOptions = [
  { title: 'Centrado', value: 'centered' },
  { title: 'Ancho completo', value: 'full-width' },
]

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'pagina'
}

const productsNavItem = (order = 0): { label: string; slug: string; link: string; order: number } => ({
  label: 'Productos',
  slug: 'products',
  link: '/products',
  order,
})

function isProductsNavItem(item: any): boolean {
  return item?.slug === 'products' || item?.link === '/products' || item?.label === 'Productos'
}

function ensureProductsItem() {
  if (!config.value.navigation.some(isProductsNavItem))
    config.value.navigation.push(productsNavItem(config.value.navigation.length))

  config.value.navigation.forEach((item, i) => {
    item.order = i
  })
}

// Rutas reservadas de la tienda que no pueden usarse como slug de página personalizada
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

function addNavItem() {
  const count = config.value.navigation.length + 1
  const newItem = { label: '', slug: `nueva-pagina-${count}`, link: `/nueva-pagina-${count}`, order: count - 1 }

  config.value.navigation.push(newItem)
}

function autoSlug(item: { label: string; slug: string; link: string }, index: number) {
  if (!item.slug || item.slug === slugify(item.label) || item.slug.startsWith('nueva-pagina-')) {
    const newSlug = slugify(item.label) || `nueva-pagina-${config.value.navigation.length + 1}`

    item.slug = newSlug
  }

  // Validar si el slug choca con una ruta reservada
  if (isReservedRoute(item.slug)) {
    item.slug = `${item.slug}-pagina`
    slugWarnings.value[index] = `El slug "${item.slug.replace('-pagina', '')}" está reservado por el sistema. Se ha modificado a "${item.slug}".`
  }
  else {
    delete slugWarnings.value[index]
  }
  item.link = `/${item.slug}`
}

function onLabelUpdate(item: { label: string; slug: string; link: string }, index: number, val: string) {
  item.label = val
  autoSlug(item, index)
}

function onSlugUpdate(item: { label: string; slug: string; link: string }, index: number, val: string) {
  if (isProductsNavItem(item))
    return
  item.slug = val
  if (isReservedRoute(val)) {
    item.slug = `${val}-pagina`
    slugWarnings.value[index] = `El slug "${val}" está reservado por el sistema. Se ha modificado a "${item.slug}".`
  }
  else {
    delete slugWarnings.value[index]
  }
  item.link = `/${item.slug}`
}

function onColorPickerUpdate(v: any) {
  if (colorPickerTarget.value)
    setColor(colorPickerTarget.value, typeof v === 'string' ? v : v.hex)
}

function removeNavItem(index: number) {
  const item = config.value.navigation[index]
  if (!item)
    return
  if (isProductsNavItem(item))
    return
  const slug = item.slug
  if (!slug) {
    config.value.navigation.splice(index, 1)
    config.value.navigation.forEach((it, i) => {
      it.order = i
    })

    return
  }

  deletePageWithConfirm(slug, () => {
    config.value.navigation.splice(index, 1)
    config.value.navigation.forEach((it, i) => {
      it.order = i
    })
  })
}

async function deletePageWithConfirm(slug: string, onDone: () => void) {
  try {
    const res = await api.get(`/store-settings/page/${slug}`)
    const page = res.data?.data
    const hasContent = page?.sections?.length > 0 || page?.content || page?.title
    if (hasContent) {
      const ok = await confirm({ title: 'Eliminar página', message: `La página <strong>"${page.title || slug}"</strong> tiene contenido. ¿Estás seguro de eliminar la página y todo su contenido?`, confirmText: 'Eliminar', color: 'error' })
      if (!ok)
        return
    }
    await api.delete(`/store-settings/page/${slug}`)
    syncSidebarPages()
    onDone()
    errorMsg.value = 'Página eliminada'
    snackbarColor.value = 'success'
    showSnackbar.value = true
  }
  catch {
    onDone()
  }
}

function syncSidebarPages() {
  const pages = config.value.navigation
    .filter(item => !isProductsNavItem(item))
    .map((item: any) => ({
      slug: item.slug || slugify(item.label),
      label: item.label,
      order: item.order,
    }))

  localStorage.setItem('ferreteria-pages', JSON.stringify(pages))
  window.dispatchEvent(new CustomEvent('ferreteria-pages-updated'))
}

function moveNavItem(index: number, direction: number) {
  const newIndex = index + direction
  if (newIndex < 0 || newIndex >= config.value.navigation.length)
    return

  const items = config.value.navigation

  ;[items[index], items[newIndex]] = [items[newIndex], items[index]]
  items.forEach((item, i) => {
    item.order = i
  })
}

function openColorPicker(target: string) {
  colorPickerTarget.value = target
  showColorPicker.value = true
}

function getColor(key: string): string {
  return (config.value as any)[`${key}_color`] || ''
}

function setColor(key: string, val: string) {
  ;(config.value as any)[`${key}_color`] = val
}

async function handleLogoUpload(file: File) {
  if (!file)
    return
  const fd = new FormData()

  fd.append('file', file)
  try {
    const res = await api.post('/store-settings/upload-logo', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })

    config.value.logo.url = res.data.data.url
  }
  catch {
    errorMsg.value = 'Error al subir logo'
    snackbarColor.value = 'error'
    showSnackbar.value = true
  }
}

async function deleteLogo() {
  try {
    await api.delete('/store-settings/delete-logo')
    config.value.logo.url = ''
    errorMsg.value = 'Logo eliminado'
    snackbarColor.value = 'success'
    showSnackbar.value = true
  }
  catch {
    errorMsg.value = 'Error al eliminar logo'
    snackbarColor.value = 'error'
    showSnackbar.value = true
  }
}

async function save() {
  saving.value = true
  ensureProductsItem()
  try {
    await api.put('/store-settings/header', { value: config.value })
    syncSidebarPages()
    errorMsg.value = 'Configuración guardada'
    snackbarColor.value = 'success'
    showSnackbar.value = true
  }
  catch (e: any) {
    errorMsg.value = e?.response?.data?.message || 'Error al guardar'
    snackbarColor.value = 'error'
    showSnackbar.value = true
  }
  finally {
    saving.value = false
  }
}

onMounted(async () => {
  loading.value = true
  try {
    const res = await api.get('/store-settings/header')
    if (res.data?.data) {
      const data = res.data.data
      if (data.navigation) {
        data.navigation = data.navigation.map((item: any) => ({
          ...item,
          slug: item.slug || slugify(item.label || `pagina-${item.order}`),
          link: item.link || `/${item.slug || slugify(item.label || `pagina-${item.order}`)}`,
        }))

        const pages = data.navigation.map((item: any) => ({
          slug: item.slug,
          label: item.label,
          order: item.order,
        }))

        localStorage.setItem('ferreteria-pages', JSON.stringify(pages))
      }
      config.value = { ...config.value, ...data }
      ensureProductsItem()
      syncSidebarPages()
    }
  }
  catch (e: any) {
    errorMsg.value = e?.response?.data?.message || 'Usando valores por defecto'
    snackbarColor.value = 'warning'
    showSnackbar.value = true
  }
  finally {
    loading.value = false
  }
})
</script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="d-flex align-center justify-space-between mb-4">
        <div>
          <h1 class="text-h4 font-weight-bold mb-1">
            Editor de Encabezado
          </h1>
          <p class="text-medium-emphasis">
            Personaliza el encabezado de la tienda
          </p>
        </div>
        <VBtn
          color="primary"
          :loading="saving"
          prepend-icon="ri-save-line"
          @click="save"
        >
          Guardar Cambios
        </VBtn>
      </div>
    </VCol>

    <VCol cols="12">
      <div
        v-if="loading"
        class="d-flex justify-center pa-8"
      >
        <VProgressCircular
          indeterminate
          color="primary"
          size="48"
        />
      </div>

      <template v-if="!loading">
        <VCard
          class="mb-6 overflow-hidden"
          variant="outlined"
        >
          <VCardText class="pa-0">
            <div
              :style="{
                fontFamily: config.font_family,
                background: config.background_color,
                color: config.text_color,
              }"
              class="px-4"
            >
              <div :class="config.layout === 'full-width' ? '' : 'max-w-7xl mx-auto'">
                <div
                  class="d-flex align-center justify-between"
                  style="min-height: 64px;"
                >
                  <div class="d-flex align-center">
                    <img
                      v-if="config.logo.url"
                      :src="config.logo.url"
                      alt="Logo"
                      style="max-height: 48px; max-width: 160px"
                      class="me-3"
                    >
                    <span
                      v-else
                      class="text-h5 font-weight-bold"
                      :style="{ color: config.hover_color }"
                    >
                      {{ config.site_name || 'Ferretería' }}
                    </span>
                  </div>
                  <nav class="d-none d-md-flex gap-2">
                    <span
                      v-for="item in config.navigation"
                      :key="item.label || item.order"
                      class="px-3 py-2 text-body-2"
                      :style="{ color: config.text_color }"
                    >
                      {{ item.label }}
                    </span>
                  </nav>
                  <div class="d-flex align-center gap-2">
                    <svg
                      v-if="config.show_search"
                      style="width:20px;height:20px;"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <svg
                      style="width:20px;height:20px;"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                    <svg
                      style="width:20px;height:20px;"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </VCardText>
        </VCard>

        <VRow>
          <VCol
            cols="12"
            md="8"
          >
            <VCard
              class="mb-6"
              title="Logo"
            >
              <VCardText>
                <VRow>
                  <VCol
                    cols="12"
                    sm="6"
                  >
                    <div
                      v-if="config.logo.url"
                      class="d-flex align-center ga-2 mb-3"
                    >
                      <VImg
                        :src="config.logo.url"
                        max-width="200"
                        max-height="80"
                        contain
                        class="border rounded pa-2"
                      />
                      <VBtn
                        icon
                        color="error"
                        size="small"
                        title="Eliminar logo"
                        @click="deleteLogo"
                      >
                        <VIcon icon="ri-delete-bin-line" />
                      </VBtn>
                    </div>
                    <VFileInput
                      label="Subir logo"
                      accept="image/png,image/jpeg,image/svg+xml,image/webp"
                      variant="outlined"
                      density="compact"
                      hide-details
                      prepend-icon="ri-upload-2-line"
                      @update:model-value="handleLogoUpload"
                    />
                  </VCol>
                  <VCol
                    cols="6"
                    sm="3"
                  >
                    <VTextField
                      v-model="config.logo.width"
                      label="Ancho (px)"
                      type="number"
                      variant="outlined"
                      density="compact"
                      hide-details
                    />
                  </VCol>
                  <VCol
                    cols="6"
                    sm="3"
                  >
                    <VTextField
                      v-model="config.logo.height"
                      label="Alto (px)"
                      type="number"
                      variant="outlined"
                      density="compact"
                      hide-details
                    />
                  </VCol>
                </VRow>
              </VCardText>
            </VCard>

            <VCard
              class="mb-6"
              title="Configuración General"
            >
              <VCardText>
                <VRow>
                  <VCol
                    cols="12"
                    sm="6"
                  >
                    <VTextField
                      v-model="config.site_name"
                      label="Nombre del sitio"
                      variant="outlined"
                      density="compact"
                      hide-details
                    />
                  </VCol>
                  <VCol
                    cols="12"
                    sm="6"
                  >
                    <VSelect
                      v-model="config.font_family"
                      label="Tipografía"
                      :items="fontOptions"
                      item-title="title"
                      item-value="value"
                      variant="outlined"
                      density="compact"
                      hide-details
                    />
                  </VCol>
                  <VCol
                    cols="12"
                    sm="6"
                  >
                    <VSelect
                      v-model="config.layout"
                      label="Diseño"
                      :items="layoutOptions"
                      item-title="title"
                      item-value="value"
                      variant="outlined"
                      density="compact"
                      hide-details
                    />
                  </VCol>
                  <VCol
                    cols="12"
                    sm="6"
                  >
                    <VSwitch
                      v-model="config.is_sticky"
                      label="Fijo (sticky)"
                      density="compact"
                      hide-details
                      class="me-4"
                    />
                    <VSwitch
                      v-model="config.show_search"
                      label="Mostrar búsqueda"
                      density="compact"
                      hide-details
                    />
                  </VCol>
                </VRow>
              </VCardText>
            </VCard>
          </VCol>

          <VCol
            cols="12"
            md="4"
          >
            <VCard
              class="mb-6"
              title="Colores"
            >
              <VCardText>
                <div class="d-flex flex-column ga-4">
                  <div
                    v-for="(label, key) in { background: 'Fondo', text: 'Texto', hover: 'Acento' }"
                    :key="key"
                  >
                    <label class="text-caption text-medium-emphasis mb-1 d-block">{{ label }}</label>
                    <div class="d-flex align-center ga-3">
                      <VAvatar
                        :color="getColor(key)"
                        size="36"
                        class="cursor-pointer border"
                        @click="openColorPicker(key)"
                      />
                      <VTextField
                        :model-value="getColor(key)"
                        variant="outlined"
                        density="compact"
                        hide-details
                        class="flex-grow-1"
                        @update:model-value="(v: string) => setColor(key, v)"
                      />
                    </div>
                  </div>
                </div>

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
              </VCardText>
            </VCard>
          </VCol>
        </VRow>

        <VCard title="Menú de Navegación">
          <VCardText>
            <VTable density="compact">
              <thead>
                <tr>
                  <th
                    class="text-caption font-weight-bold text-medium-emphasis text-uppercase"
                    style="width:40px"
                  >
                    #
                  </th>
                  <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase">
                    Etiqueta
                  </th>
                  <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase">
                    Slug
                  </th>
                  <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase">
                    Enlace
                  </th>
                  <th
                    class="text-caption font-weight-bold text-medium-emphasis text-uppercase"
                    style="width:140px"
                  >
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in config.navigation"
                  :key="index"
                >
                  <td class="text-center text-medium-emphasis">
                    {{ index + 1 }}
                  </td>
                  <td>
                    <VTextField
                      v-model="item.label"
                      variant="outlined"
                      density="compact"
                      hide-details
                      placeholder="Etiqueta"
                      @update:model-value="onLabelUpdate(item, index, $event)"
                    />
                  </td>
                  <td>
                    <VTextField
                      v-model="item.slug"
                      variant="outlined"
                      density="compact"
                      hide-details
                      placeholder="slug"
                      :readonly="isProductsNavItem(item)"
                      @update:model-value="onSlugUpdate(item, index, $event)"
                    />
                    <VAlert
                      v-if="slugWarnings[index]"
                      type="warning"
                      variant="tonal"
                      density="compact"
                      class="mt-1"
                      dismissible
                      @update:model-value="delete slugWarnings[index]"
                    >
                      {{ slugWarnings[index] }}
                    </VAlert>
                  </td>
                  <td>
                    <VTextField
                      :model-value="`/${item.slug}`"
                      variant="outlined"
                      density="compact"
                      hide-details
                      placeholder="/slug"
                      readonly
                    />
                  </td>
                  <td>
                    <div class="d-flex ga-1">
                      <IconBtn
                        size="small"
                        color="primary"
                        title="Editar página"
                        @click="navigateTo(`/pages/${item.slug}`)"
                      >
                        <VIcon
                          icon="ri-pencil-line"
                          size="16"
                        />
                      </IconBtn>
                      <IconBtn
                        size="small"
                        title="Arriba"
                        :disabled="index === 0"
                        @click="moveNavItem(index, -1)"
                      >
                        <VIcon
                          icon="ri-arrow-up-line"
                          size="16"
                        />
                      </IconBtn>
                      <IconBtn
                        size="small"
                        title="Abajo"
                        :disabled="index === config.navigation.length - 1"
                        @click="moveNavItem(index, 1)"
                      >
                        <VIcon
                          icon="ri-arrow-down-line"
                          size="16"
                        />
                      </IconBtn>
                      <IconBtn
                        v-if="!isProductsNavItem(item)"
                        size="small"
                        color="error"
                        title="Eliminar"
                        @click="removeNavItem(index)"
                      >
                        <VIcon
                          icon="ri-delete-bin-line"
                          size="16"
                        />
                      </IconBtn>
                      <IconBtn
                        v-else
                        size="small"
                        disabled
                        title="Este enlace es obligatorio y no se puede eliminar"
                      >
                        <VIcon
                          icon="ri-delete-bin-line"
                          size="16"
                        />
                      </IconBtn>
                    </div>
                  </td>
                </tr>
                <tr v-if="!config.navigation.length">
                  <td
                    colspan="5"
                    class="text-center text-medium-emphasis py-4"
                  >
                    Sin elementos de navegación
                  </td>
                </tr>
              </tbody>
            </VTable>
            <VBtn
              variant="tonal"
              color="primary"
              class="mt-3"
              size="small"
              prepend-icon="ri-add-line"
              @click="addNavItem"
            >
              Agregar Elemento
            </VBtn>
          </VCardText>
        </VCard>
      </template>
    </VCol>
  </VRow>

  <VSnackbar
    v-model="showSnackbar"
    :timeout="4000"
    :color="snackbarColor"
  >
    {{ errorMsg }}
    <template #actions>
      <VBtn
        variant="text"
        @click="showSnackbar = false"
      >
        Cerrar
      </VBtn>
    </template>
  </VSnackbar>
</template>
