<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { confirm } = useConfirmDialog()

const api = useApi()
const search = ref('')
const dialog = ref(false)
const editing = ref<any>(null)
const posts = ref<any[]>([])
const loading = ref(true)

const form = reactive({
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  featured_image: '',
  author: '',
  status: 'draft',
  published_at: '',
  meta_title: '',
  meta_description: '',
})

async function loadPosts() {
  loading.value = true
  try {
    const params: any = { per_page: 50 }
    const { data } = await api.get('/admin/posts', { params })

    posts.value = data.data || []
  }
  catch {
    posts.value = []
  }
  finally {
    loading.value = false
  }
}

function openCreate() {
  editing.value = null
  Object.assign(form, {
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    featured_image: '',
    author: '',
    status: 'draft',
    published_at: '',
    meta_title: '',
    meta_description: '',
  })
  dialog.value = true
}

function openEdit(post: any) {
  editing.value = post
  Object.assign(form, {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt || '',
    content: post.content || '',
    featured_image: post.featured_image || '',
    author: post.author || '',
    status: post.status,
    published_at: post.published_at || '',
    meta_title: post.meta_title || '',
    meta_description: post.meta_description || '',
  })
  dialog.value = true
}

async function remove(post: any) {
  const ok = await confirm({ title: 'Eliminar post', message: `¿Eliminar <strong>"${post.title}"</strong>?`, confirmText: 'Eliminar', color: 'error' })
  if (ok) {
    await api.delete(`/admin/posts/${post.id}`)
    loadPosts()
  }
}

async function save() {
  const payload = { ...form }

  if (payload.slug && editing.value && payload.slug === editing.value.slug)
    payload.slug = undefined
  if (!payload.slug)
    delete payload.slug
  if (!payload.excerpt)
    delete payload.excerpt
  if (!payload.content)
    delete payload.content
  if (!payload.featured_image)
    delete payload.featured_image
  if (!payload.author)
    delete payload.author
  if (!payload.published_at)
    delete payload.published_at
  if (!payload.meta_title)
    delete payload.meta_title
  if (!payload.meta_description)
    delete payload.meta_description

  if (editing.value)
    await api.put(`/admin/posts/${editing.value.id}`, payload)
  else
    await api.post('/admin/posts', payload)

  dialog.value = false
  editing.value = null
  loadPosts()
}

function formatDate(date: string) {
  if (!date)
    return '—'

  return new Date(date).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })
}

onMounted(loadPosts)
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardTitle class="d-flex align-center">
          <span class="text-h5">Posts del Blog</span>
          <VSpacer />
          <VTextField
            v-model="search"
            density="compact"
            placeholder="Filtrar..."
            prepend-inner-icon="ri-search-line"
            variant="outlined"
            hide-details
            style="max-width: 250px"
            class="me-2"
            clearable
          />
          <VBtn
            color="primary"
            prepend-icon="ri-add-line"
            @click="openCreate"
          >
            Nuevo Post
          </VBtn>
        </VCardTitle>
        <VCardText>
          <VTable class="text-no-wrap">
            <thead>
              <tr>
                <th>Título</th>
                <th>Autor</th>
                <th>Estado</th>
                <th>Publicado</th>
                <th class="text-center">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="post in posts.filter(p => !search || p.title.toLowerCase().includes(search.toLowerCase()))"
                :key="post.id"
              >
                <td class="font-weight-medium">
                  {{ post.title }}
                </td>
                <td>{{ post.author || '—' }}</td>
                <td>
                  <VChip
                    size="small"
                    label
                    :color="post.status === 'published' ? 'success' : 'warning'"
                  >
                    {{ post.status === 'published' ? 'Publicado' : 'Borrador' }}
                  </VChip>
                </td>
                <td>{{ formatDate(post.published_at) }}</td>
                <td class="text-center">
                  <VBtn
                    icon="ri-edit-line"
                    size="x-small"
                    variant="text"
                    @click="openEdit(post)"
                  />
                  <VBtn
                    icon="ri-delete-bin-line"
                    size="x-small"
                    variant="text"
                    color="error"
                    @click="remove(post)"
                  />
                </td>
              </tr>
              <tr v-if="!loading && !posts.length">
                <td
                  colspan="5"
                  class="text-center text-medium-emphasis py-6"
                >
                  No hay posts registrados
                </td>
              </tr>
              <tr v-if="loading">
                <td
                  colspan="5"
                  class="text-center text-medium-emphasis py-6"
                >
                  Cargando...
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
        max-width="720"
      >
        <VCard>
          <VCardTitle>{{ editing ? 'Editar' : 'Nuevo' }} Post</VCardTitle>
          <VCardText>
            <VRow>
              <VCol cols="12">
                <VTextField
                  v-model="form.title"
                  label="Título"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.slug"
                  label="Slug"
                  hide-details="auto"
                  placeholder="Opcional (se genera del título)"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.author"
                  label="Autor"
                  hide-details="auto"
                  placeholder="Opcional"
                />
              </VCol>
              <VCol cols="12">
                <VTextField
                  v-model="form.featured_image"
                  label="URL de imagen destacada"
                  hide-details="auto"
                  placeholder="https://..."
                />
              </VCol>
              <VCol cols="12">
                <VTextarea
                  v-model="form.excerpt"
                  label="Resumen"
                  rows="2"
                  hide-details="auto"
                />
              </VCol>
              <VCol cols="12">
                <VTextarea
                  v-model="form.content"
                  label="Contenido"
                  rows="6"
                  hint="Soporta HTML básico"
                  persistent-hint
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VSelect
                  v-model="form.status"
                  label="Estado"
                  :items="[
                    { title: 'Borrador', value: 'draft' },
                    { title: 'Publicado', value: 'published' },
                  ]"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.published_at"
                  label="Fecha de publicación"
                  type="datetime-local"
                  hide-details="auto"
                />
              </VCol>
              <VCol cols="12">
                <VTextField
                  v-model="form.meta_title"
                  label="Meta título"
                  hide-details="auto"
                  placeholder="Opcional"
                />
              </VCol>
              <VCol cols="12">
                <VTextarea
                  v-model="form.meta_description"
                  label="Meta descripción"
                  rows="2"
                  hide-details="auto"
                  placeholder="Opcional"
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
