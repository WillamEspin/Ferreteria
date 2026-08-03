<script setup lang="ts">
import { nextTick, onMounted, reactive, ref } from 'vue'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { confirm } = useConfirmDialog()

const api = useApi()
const search = ref('')
const dialog = ref(false)
const editing = ref<any>(null)
const tags = ref<any[]>([])
const form = reactive({ name: '', slug: '', type: '' })

async function loadTags() {
  try {
    const params: any = {}
    if (search.value)
      params.search = search.value
    const { data } = await api.get('/tags', { params })

    tags.value = data.data || []
  }
  catch {
    tags.value = []
  }
}

function openCreate() {
  editing.value = null
  Object.assign(form, { name: '', slug: '', type: '' })
  dialog.value = true
}

async function openEdit(tag: any) {
  const ok = await confirm({ title: 'Editar etiqueta', message: `¿Deseas editar la etiqueta <strong>"${tag.name}"</strong>?`, confirmText: 'Editar', color: 'primary', icon: 'ri-edit-line' })
  if (!ok)
    return
  editing.value = tag
  Object.assign(form, { name: tag.name, slug: tag.slug, type: tag.type || '' })
  await nextTick()
  dialog.value = true
}

async function duplicate(tag: any) {
  const ok = await confirm({ title: 'Duplicar etiqueta', message: `¿Deseas duplicar la etiqueta <strong>"${tag.name}"</strong>?`, confirmText: 'Duplicar', color: 'primary', icon: 'ri-file-copy-line' })
  if (!ok)
    return

  const payload = {
    name: `${tag.name} (copia)`,
    slug: `${tag.slug}-copia-${Date.now()}`,
    type: tag.type || '',
  }

  if (!payload.type)
    delete payload.type

  await api.post('/tags', payload)
  loadTags()
}

async function remove(tag: any) {
  const ok = await confirm({ title: 'Eliminar etiqueta', message: `¿Eliminar <strong>"${tag.name}"</strong>?`, confirmText: 'Eliminar', color: 'error' })
  if (ok) {
    await api.delete(`/tags/${tag.id}`)
    loadTags()
  }
}

async function save() {
  const payload = { ...form }
  if (!payload.type)
    delete payload.type

  if (editing.value)
    await api.put(`/tags/${editing.value.id}`, payload)
  else
    await api.post('/tags', payload)

  dialog.value = false
  editing.value = null
  loadTags()
}

onMounted(loadTags)
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardTitle class="d-flex align-center">
          <span class="text-h5">Etiquetas</span>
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
            @update:model-value="loadTags"
          />
          <VBtn
            color="primary"
            prepend-icon="ri-add-line"
            @click="openCreate"
          >
            Nueva Etiqueta
          </VBtn>
        </VCardTitle>
        <VCardText>
          <VTable class="text-no-wrap">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Slug</th>
                <th>Tipo</th>
                <th>Productos</th>
                <th class="text-center">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="tag in tags"
                :key="tag.id"
              >
                <td class="font-weight-medium">
                  {{ tag.name }}
                </td>
                <td>{{ tag.slug }}</td>
                <td>
                  <VChip
                    v-if="tag.type"
                    size="small"
                    label
                    color="info"
                  >
                    {{ tag.type }}
                  </VChip>
                  <span
                    v-else
                    class="text-medium-emphasis"
                  >—</span>
                </td>
                <td>
                  <VChip
                    size="small"
                    label
                  >
                    {{ tag.products_count || 0 }}
                  </VChip>
                </td>
                <td class="text-center">
                  <VBtn
                    icon="ri-edit-line"
                    size="x-small"
                    variant="text"
                    @click="openEdit(tag)"
                  />
                  <VBtn
                    icon="ri-file-copy-line"
                    size="x-small"
                    variant="text"
                    @click="duplicate(tag)"
                  />
                  <VBtn
                    icon="ri-delete-bin-line"
                    size="x-small"
                    variant="text"
                    color="error"
                    @click="remove(tag)"
                  />
                </td>
              </tr>
              <tr v-if="!tags.length">
                <td
                  colspan="5"
                  class="text-center text-medium-emphasis py-6"
                >
                  No hay etiquetas registradas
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
        max-width="500"
      >
        <VCard>
          <VCardTitle>{{ editing ? 'Editar' : 'Nueva' }} Etiqueta</VCardTitle>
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
                />
              </VCol>
              <VCol cols="12">
                <VTextField
                  v-model="form.type"
                  label="Tipo (ej: color, material, uso)"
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
