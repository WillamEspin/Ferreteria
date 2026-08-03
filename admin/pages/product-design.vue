<script setup lang="ts">
const api = useApi()
const loading = ref(true)
const saving = ref(false)
const showSnackbar = ref(false)
const snackbarMsg = ref('')
const snackbarColor = ref('success')

interface SectionDef {
  key: string
  label: string
  icon: string
  description: string
  enabled: boolean
  required?: boolean
  options: Record<string, any>
}

const defaults: SectionDef[] = [
  {
    key: 'gallery',
    label: 'Galería de imágenes',
    icon: 'ri-image-line',
    description: 'Imagen principal y miniaturas del producto',
    enabled: true,
    required: true,
    options: {},
  },
  {
    key: 'info',
    label: 'Información del producto',
    icon: 'ri-information-line',
    description: 'Nombre, marca, SKU, precio y disponibilidad',
    enabled: true,
    required: true,
    options: {},
  },
  {
    key: 'buy_box',
    label: 'Compra',
    icon: 'ri-shopping-cart-line',
    description: 'Selector de cantidad y botón "Agregar al carrito"',
    enabled: true,
    required: true,
    options: {},
  },
  {
    key: 'specs',
    label: 'Especificaciones',
    icon: 'ri-table-2',
    description: 'Tabla de especificaciones del producto',
    enabled: true,
    options: {},
  },
  {
    key: 'attributes',
    label: 'Atributos',
    icon: 'ri-list-check-2',
    description: 'Material, voltaje, potencia, capacidad, peso y garantía',
    enabled: true,
    options: {},
  },
  {
    key: 'description',
    label: 'Descripción',
    icon: 'ri-file-text-line',
    description: 'Descripción larga del producto',
    enabled: true,
    options: {},
  },
  {
    key: 'related',
    label: 'Productos relacionados',
    icon: 'ri-box-3-line',
    description: 'Sugerencias de productos similares',
    enabled: true,
    options: { limit: 4 },
  },
  {
    key: 'reviews',
    label: 'Reseñas de clientes',
    icon: 'ri-star-line',
    description: 'Comentarios y calificaciones de los compradores',
    enabled: true,
    options: {},
  },
]

const sections = ref<SectionDef[]>(JSON.parse(JSON.stringify(defaults)))
const showPreview = ref(true)
const activeSections = computed(() => sections.value.filter(s => s.enabled))

function moveSection(index: number, direction: number) {
  const newIndex = index + direction
  if (newIndex < 0 || newIndex >= sections.value.length)
    return
  const tmp = sections.value[index]

  sections.value[index] = sections.value[newIndex]
  sections.value[newIndex] = tmp
}

async function load() {
  loading.value = true
  try {
    const res = await api.get('/store-settings/product-design')
    const data = res.data?.data
    if (data?.sections?.length)
      sections.value = data.sections
    else
      sections.value = JSON.parse(JSON.stringify(defaults))
  }
  catch {
    sections.value = JSON.parse(JSON.stringify(defaults))
  }
  finally {
    loading.value = false
  }
}

async function save() {
  saving.value = true
  try {
    await api.put('/store-settings/product-design', {
      value: {
        sections: sections.value,
        updated_at: new Date().toISOString(),
      },
    })
    snackbarMsg.value = 'Diseño de la página guardado'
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
  sections.value = JSON.parse(JSON.stringify(defaults))
}

onMounted(load)
</script>

<template>
  <div>
    <VRow>
      <VCol
        cols="12"
        lg="5"
      >
        <VCard class="mb-4">
          <VCardTitle class="d-flex align-center">
            <VIcon start>
              ri-stack-line
            </VIcon>
            Secciones de la página de producto
            <VSpacer />
            <VSwitch
              v-model="showPreview"
              label="Preview"
              density="compact"
              hide-details
            />
          </VCardTitle>
          <VDivider />
          <VCardText>
            <VAlert
              type="info"
              variant="tonal"
              density="compact"
              class="mb-4"
            >
              Ordena las secciones con las flechas y activa o desactiva cada bloque. Las secciones marcadas como obligatorias no pueden desactivarse.
            </VAlert>
            <div
              v-for="(section, index) in sections"
              :key="section.key"
              class="section-row"
            >
              <div class="section-handle d-flex align-center">
                <VIcon color="grey-lighten-1">
                  ri-drag-move-2-fill
                </VIcon>
              </div>
              <div class="section-info flex-grow-1">
                <div class="d-flex align-center">
                  <VIcon
                    start
                    size="20"
                    class="me-1"
                  >
                    {{ section.icon }}
                  </VIcon>
                  <span class="font-weight-medium">{{ section.label }}</span>
                  <VChip
                    v-if="section.required"
                    size="x-small"
                    color="info"
                    class="ms-2"
                  >
                    obligatoria
                  </VChip>
                </div>
                <div class="text-caption text-medium-emphasis">
                  {{ section.description }}
                </div>
              </div>
              <VBtn
                icon="ri-arrow-up-line"
                size="x-small"
                variant="text"
                :disabled="index === 0"
                @click="moveSection(index, -1)"
              />
              <VBtn
                icon="ri-arrow-down-line"
                size="x-small"
                variant="text"
                :disabled="index === sections.length - 1"
                @click="moveSection(index, 1)"
              />
              <VSwitch
                :model-value="section.enabled"
                color="primary"
                density="compact"
                hide-details
                :disabled="section.required"
                @update:model-value="(v: any) => (section.enabled = !!v)"
              />
            </div>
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
              prepend-icon="ri-save-line"
              :loading="saving"
              @click="save"
            >
              Guardar diseño
            </VBtn>
          </VCardActions>
        </VCard>
      </VCol>

      <VCol
        cols="12"
        lg="7"
      >
        <VCard v-if="showPreview">
          <VCardTitle class="d-flex align-center">
            <VIcon start>
              ri-eye-line
            </VIcon>
            Maquetación de la página de producto
          </VCardTitle>
          <VDivider />
          <VCardText class="preview-area">
            <div class="mock-browser">
              <div class="mock-browser-bar">
                <span class="dot red" />
                <span class="dot yellow" />
                <span class="dot green" />
                <span class="mock-url">ferreteria.local/products/taladro-percutor-13mm-800w</span>
              </div>
              <div class="mock-page">
                <div
                  v-for="section in activeSections"
                  :key="section.key"
                  class="mock-section"
                >
                  <template v-if="section.key === 'gallery'">
                    <div class="mock-gallery">
                      <div class="mock-main-image" />
                      <div class="mock-thumbs">
                        <div
                          v-for="t in 4"
                          :key="t"
                          class="mock-thumb"
                        />
                      </div>
                    </div>
                  </template>

                  <template v-else-if="section.key === 'info'">
                    <div class="mock-block">
                      <div class="mock-line narrow" />
                      <div class="mock-line title" />
                      <div class="mock-line tiny" />
                      <div class="mock-price" />
                    </div>
                  </template>

                  <template v-else-if="section.key === 'buy_box'">
                    <div class="mock-block">
                      <div class="mock-stepper" />
                      <div class="mock-button" />
                    </div>
                  </template>

                  <template v-else-if="section.key === 'specs'">
                    <div class="mock-block">
                      <div class="mock-table">
                        <div
                          v-for="r in 3"
                          :key="r"
                          class="mock-table-row"
                        >
                          <span class="mock-line tiny w-25" />
                          <span class="mock-line tiny w-50" />
                        </div>
                      </div>
                    </div>
                  </template>

                  <template v-else-if="section.key === 'attributes'">
                    <div class="mock-block">
                      <div class="mock-attr-list">
                        <div
                          v-for="a in 4"
                          :key="a"
                          class="mock-attr"
                        >
                          <span class="mock-line tiny w-25" />
                          <span class="mock-line tiny w-40" />
                        </div>
                      </div>
                    </div>
                  </template>

                  <template v-else-if="section.key === 'description'">
                    <div class="mock-block">
                      <div
                        v-for="p in 3"
                        :key="p"
                        class="mock-line"
                      />
                    </div>
                  </template>

                  <template v-else-if="section.key === 'related'">
                    <div class="mock-block">
                      <div class="mock-line title w-50" />
                      <div class="mock-products-row">
                        <div
                          v-for="r in 4"
                          :key="r"
                          class="mock-card"
                        >
                          <div class="mock-card-img" />
                          <div class="mock-line tiny w-75" />
                          <div class="mock-line tiny w-50" />
                        </div>
                      </div>
                    </div>
                  </template>

                  <template v-else-if="section.key === 'reviews'">
                    <div class="mock-block">
                      <div class="mock-line title w-50" />
                      <div class="mock-review">
                        <div class="mock-avatar" />
                        <div class="mock-review-body">
                          <div class="mock-line tiny w-25" />
                          <div class="mock-line" />
                        </div>
                      </div>
                      <div class="mock-review">
                        <div class="mock-avatar" />
                        <div class="mock-review-body">
                          <div class="mock-line tiny w-25" />
                          <div class="mock-line" />
                        </div>
                      </div>
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </VCardText>
        </VCard>
        <VCard v-else>
          <VCardText class="text-center py-10 text-medium-emphasis">
            <VIcon
              size="48"
              class="mb-2"
            >
              ri-eye-off-line
            </VIcon>
            <div>Vista previa desactivada</div>
          </VCardText>
        </VCard>
      </VCol>
    </VRow>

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
.section-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 8px;
  margin-bottom: 8px;
  background: rgb(var(--v-theme-surface));
  transition: border-color 0.2s;
}
.section-row:hover {
  border-color: rgb(var(--v-theme-primary));
}
.section-handle {
  cursor: grab;
}
.preview-area {
  background: #e5e7eb;
}
.mock-browser {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.1);
}
.mock-browser-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #1f2937;
  padding: 10px 14px;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.dot.red { background: #ef4444; }
.dot.yellow { background: #f59e0b; }
.dot.green { background: #22c55e; }
.mock-url {
  flex: 1;
  background: #374151;
  color: #9ca3af;
  font-size: 12px;
  padding: 3px 10px;
  border-radius: 6px;
  margin-left: 6px;
}
.mock-page {
  background: #ffffff;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.mock-section {
  position: relative;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  padding: 14px;
  background: #f9fafb;
}
.mock-gallery {
  display: flex;
  gap: 16px;
}
.mock-main-image {
  width: 280px;
  height: 280px;
  border-radius: 8px;
  background: linear-gradient(135deg, #e5e7eb 40%, #d1d5db);
  flex-shrink: 0;
}
.mock-thumbs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}
.mock-thumb {
  width: 64px;
  height: 64px;
  border-radius: 6px;
  background: linear-gradient(135deg, #e5e7eb 40%, #d1d5db);
}
.mock-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mock-line {
  height: 10px;
  border-radius: 6px;
  background: #e5e7eb;
  width: 100%;
}
.mock-line.title {
  height: 16px;
  width: 70%;
  background: #d1d5db;
}
.mock-line.narrow {
  width: 30%;
}
.mock-line.tiny {
  height: 8px;
  width: 40%;
}
.mock-line.w-25 { width: 25%; }
.mock-line.w-40 { width: 40%; }
.mock-line.w-50 { width: 50%; }
.mock-line.w-75 { width: 75%; }
.mock-price {
  height: 22px;
  width: 40%;
  border-radius: 6px;
  background: linear-gradient(90deg, #fdba74, #f97316);
}
.mock-stepper {
  height: 36px;
  width: 130px;
  border-radius: 8px;
  background: #e5e7eb;
}
.mock-button {
  height: 44px;
  width: 220px;
  border-radius: 8px;
  background: linear-gradient(90deg, #fdba74, #f97316);
}
.mock-table {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mock-table-row,
.mock-attr {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 8px 12px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}
.mock-attr-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mock-products-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}
.mock-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mock-card-img {
  aspect-ratio: 1 / 1;
  border-radius: 6px;
  background: linear-gradient(135deg, #e5e7eb 40%, #d1d5db);
  margin-bottom: 4px;
}
.mock-review {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.mock-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #c7d2fe, #a5b4fc);
  flex-shrink: 0;
}
.mock-review-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}
</style>
