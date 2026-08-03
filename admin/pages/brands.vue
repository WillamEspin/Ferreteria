<script setup lang="ts">
import { nextTick, onMounted, reactive, ref } from 'vue'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { confirm } = useConfirmDialog()

const api = useApi()
const search = ref('')
const dialog = ref(false)
const editing = ref<any>(null)
const brands = ref<any[]>([])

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

const form = reactive({ name: '', slug: '', description: '', logo: '', website: '', is_active: true })
const slugWarning = ref('')
const logoInputRef = ref<HTMLInputElement | null>(null)
const logoUploading = ref(false)

async function onLogoChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file)
    return
  logoUploading.value = true
  try {
    const fd = new FormData()

    fd.append('file', file)

    const { data } = await api.post('/brands/upload-logo', fd)

    form.logo = data.data.url
  }
  catch {
    // ignore
  }
  finally {
    logoUploading.value = false
    input.value = ''
  }
}

function onSlugUpdate(val: string) {
  form.slug = val
  if (isReservedRoute(val)) {
    form.slug = `${val}-marca`
    slugWarning.value = `El slug "${val}" está reservado por el sistema. Se ha modificado a "${form.slug}".`
  }
  else {
    slugWarning.value = ''
  }
}

async function loadBrands() {
  try {
    const params: any = {}
    if (search.value)
      params.search = search.value
    const { data } = await api.get('/brands', { params })

    brands.value = data.data || []
  }
  catch {
    brands.value = []
  }
}

function openCreate() {
  editing.value = null
  Object.assign(form, { name: '', slug: '', description: '', logo: '', website: '', is_active: true })
  dialog.value = true
}

async function openEdit(brand: any) {
  const ok = await confirm({ title: 'Editar marca', message: `¿Deseas editar la marca <strong>"${brand.name}"</strong>?`, confirmText: 'Editar', color: 'primary', icon: 'ri-edit-line' })
  if (!ok)
    return
  editing.value = brand
  Object.assign(form, {
    name: brand.name,
    slug: brand.slug,
    description: brand.description || '',
    logo: brand.logo || '',
    website: brand.website || '',
    is_active: brand.is_active,
  })
  await nextTick()
  dialog.value = true
}

async function duplicate(brand: any) {
  const ok = await confirm({ title: 'Duplicar marca', message: `¿Deseas duplicar la marca <strong>"${brand.name}"</strong>?`, confirmText: 'Duplicar', color: 'primary', icon: 'ri-file-copy-line' })
  if (!ok)
    return

  const payload = {
    name: `${brand.name} (copia)`,
    slug: `${brand.slug}-copia-${Date.now()}`,
    description: brand.description || '',
    logo: brand.logo || '',
    website: brand.website || '',
    is_active: brand.is_active,
  }

  await api.post('/brands', payload)
  loadBrands()
}

async function remove(brand: any) {
  const ok = await confirm({ title: 'Eliminar marca', message: `¿Eliminar <strong>"${brand.name}"</strong>?`, confirmText: 'Eliminar', color: 'error' })
  if (ok) {
    await api.delete(`/brands/${brand.id}`)
    loadBrands()
  }
}

async function save() {
  if (editing.value)
    await api.put(`/brands/${editing.value.id}`, form)
  else
    await api.post('/brands', form)

  dialog.value = false
  editing.value = null
  loadBrands()
}

onMounted(loadBrands)
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardTitle class="d-flex align-center">
          <span class="text-h5">Marcas</span>
          <VSpacer />
          <VTextField
            v-model="search"
            density="compact"
            placeholder="Buscar..."
            prepend-inner-icon="ri-search-line"
            variant="outlined"
            hide-details
            style="max-width: 250px"
            class="me-2"
            clearable
            @update:model-value="loadBrands"
          />
          <VBtn
            color="primary"
            prepend-icon="ri-add-line"
            @click="openCreate"
          >
            Nueva Marca
          </VBtn>
        </VCardTitle>
        <VCardText>
          <VTable class="text-no-wrap">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Slug</th>
                <th>Productos</th>
                <th>Estado</th>
                <th class="text-center">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="brand in brands"
                :key="brand.id"
              >
                <td>
                  <div class="d-flex align-center gap-2">
                    <VAvatar
                      v-if="brand.logo"
                      :image="brand.logo"
                      size="32"
                      class="me-2"
                    />
                    <span>{{ brand.name }}</span>
                  </div>
                </td>
                <td>{{ brand.slug }}</td>
                <td>
                  <VChip
                    size="small"
                    label
                  >
                    {{ brand.products_count || 0 }}
                  </VChip>
                </td>
                <td>
                  <VChip
                    :color="brand.is_active ? 'success' : 'secondary'"
                    size="small"
                    label
                  >
                    {{ brand.is_active ? 'Activa' : 'Inactiva' }}
                  </VChip>
                </td>
                <td class="text-center">
                  <VBtn
                    icon="ri-edit-line"
                    size="x-small"
                    variant="text"
                    @click="openEdit(brand)"
                  />
                  <VBtn
                    icon="ri-file-copy-line"
                    size="x-small"
                    variant="text"
                    @click="duplicate(brand)"
                  />
                  <VBtn
                    icon="ri-delete-bin-line"
                    size="x-small"
                    variant="text"
                    color="error"
                    @click="remove(brand)"
                  />
                </td>
              </tr>
              <tr v-if="!brands.length">
                <td
                  colspan="5"
                  class="text-center text-medium-emphasis py-6"
                >
                  No hay marcas registradas
                </td>
              </tr>
            </tbody>
          </VTable>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VDialog
        v-model="dialog"
        max-width="600"
      >
        <VCard>
          <VCardTitle>{{ editing ? 'Editar' : 'Nueva' }} Marca</VCardTitle>
          <VCardText>
            <VRow>
              <VCol cols="12">
                <VTextField
                  v-model="form.name"
                  label="Nombre"
                  hide-details="auto"
                />
              </VCol>
              <VCol cols="12">
                <VTextField
                  v-model="form.slug"
                  label="Slug"
                  hide-details="auto"
                  @update:model-value="onSlugUpdate"
                />
                <VAlert
                  v-if="slugWarning"
                  type="warning"
                  variant="tonal"
                  density="compact"
                  class="mt-1"
                  dismissible
                  @update:model-value="slugWarning.value = ''"
                >
                  {{ slugWarning }}
                </VAlert>
              </VCol>
              <VCol cols="12">
                <VTextarea
                  v-model="form.description"
                  label="Descripción"
                  hide-details="auto"
                  rows="3"
                />
              </VCol>
              <VCol cols="12">
                <div class="d-flex align-center gap-4">
                  <VAvatar
                    :color="form.logo ? undefined : 'primary'"
                    :variant="form.logo ? undefined : 'tonal'"
                    size="72"
                    rounded
                  >
                    <VImg
                      v-if="form.logo"
                      :src="form.logo"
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
                      :loading="logoUploading"
                      prepend-icon="ri-upload-2-line"
                      @click="logoInputRef?.click()"
                    >
                      Subir logo
                    </VBtn>
                    <VBtn
                      v-if="form.logo"
                      size="small"
                      variant="text"
                      color="error"
                      class="ms-2"
                      @click="form.logo = ''"
                    >
                      Quitar
                    </VBtn>
                    <input
                      ref="logoInputRef"
                      type="file"
                      accept="image/*"
                      style="display: none"
                      @change="onLogoChange"
                    >
                  </div>
                </div>
              </VCol>
              <VCol cols="12">
                <VTextField
                  v-model="form.website"
                  label="Sitio web"
                  hide-details="auto"
                />
              </VCol>
              <VCol cols="12">
                <VSwitch
                  v-model="form.is_active"
                  label="Activa"
                />
              </VCol>
            </VRow>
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
    </VCol>
  </VRow>
</template>
