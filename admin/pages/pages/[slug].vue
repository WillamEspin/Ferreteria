<script setup lang="ts">
import { type ComponentConfig, componentGroups, getComponentLabel, getConfigComponent, getPreviewComponent, usePageBuilder } from '~/composables/usePageBuilder'

const api = useApi()
const route = useRoute()
const slug = computed(() => route.params.slug as string)
const { createComponent } = usePageBuilder()

const loading = ref(true)
const saving = ref(false)
const pageTitle = ref('')
const navItem = ref<{ label: string; slug: string; link: string } | null>(null)
const components = ref<ComponentConfig[]>([])
const selectedComponent = ref<ComponentConfig | null>(null)
const componentFilter = ref('')
const panelOpen = ref(['General', 'Tienda', 'Datos', 'UI Componentes', 'Blog', 'Comercial', 'Contacto', 'Utilidades'])

const draggedType = ref<string | null>(null)
const showSnackbar = ref(false)
const snackbarMsg = ref('')
const snackbarColor = ref('success')

const filteredGroups = computed(() => {
  if (!componentFilter.value)
    return componentGroups
  const filter = componentFilter.value.toLowerCase()

  return componentGroups
    .map(g => ({
      ...g,
      components: g.components.filter(c =>
        c.label.toLowerCase().includes(filter) || c.type.includes(filter),
      ),
    }))
    .filter(g => g.components.length > 0)
})

interface LegacySection {
  id?: string
  type?: string
  content?: string
  align?: string
}

function migrateSection(section: LegacySection): ComponentConfig {
  const type = section.type || 'text'
  const id = section.id || `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const base = createComponent(type)

  base.id = id

  const configMap: Record<string, (s: LegacySection) => Record<string, any>> = {
    text: s => ({ content: s.content || '', alignment: s.align || 'left' }),
    html: s => ({ content: s.content || '' }),
    image: s => ({ src: s.content || '', alt: '', width: '100%' }),
    separator: () => ({ height: 1, color: '#e0e0e0' }),
    banner: s => ({ title: s.content || '', subtitle: '', image: '', link: '' }),
  }

  const mapper = configMap[type]

  base.config = mapper ? mapper(section) : base.config

  return base
}

function migrateSections(sections: LegacySection[]): ComponentConfig[] {
  return (sections || []).map(migrateSection)
}

function onDragStart(event: DragEvent, type: string) {
  draggedType.value = type
  if (event.dataTransfer)
    event.dataTransfer.effectAllowed = 'copy'
}

function addComponent(type: string) {
  const comp = createComponent(type)

  components.value.push(comp)
  selectedComponent.value = comp
}

function onDrop() {
  if (draggedType.value) {
    addComponent(draggedType.value)
    draggedType.value = null
  }
}

function selectComponent(component: ComponentConfig) {
  selectedComponent.value = component
}

function moveComponent(index: number, direction: number) {
  const newIndex = index + direction
  if (newIndex < 0 || newIndex >= components.value.length)
    return
  const temp = components.value[index]

  components.value[index] = components.value[newIndex]
  components.value[newIndex] = temp
}

function duplicateComponent(index: number) {
  const original = components.value[index]
  const copy = JSON.parse(JSON.stringify(original))

  copy.id = `${original.type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  components.value.splice(index + 1, 0, copy)
}

function removeComponent(index: number) {
  if (selectedComponent.value?.id === components.value[index].id)
    selectedComponent.value = null

  components.value.splice(index, 1)
}

function updateConfig(newConfig: Record<string, any>) {
  if (selectedComponent.value)
    selectedComponent.value.config = newConfig
}

async function savePage() {
  saving.value = true
  try {
    const { data } = await api.put(`/pages/${slug.value}/by-slug`, {
      title: pageTitle.value,
      components: components.value,
    })

    pageTitle.value = data.data.title || pageTitle.value
    snackbarMsg.value = 'Página guardada'
    snackbarColor.value = 'success'
    showSnackbar.value = true
  }
  catch {
    snackbarMsg.value = 'Error al guardar la página'
    snackbarColor.value = 'error'
    showSnackbar.value = true
  }
  finally {
    saving.value = false
  }
}

function previewPage() {
  if (navItem.value?.link) {
    const baseUrl = window.location.origin.replace('localhost:3000', 'localhost:3001')

    window.open(baseUrl + navItem.value.link, '_blank')
  }
  else {
    window.open(`http://localhost:3001/${slug.value}`, '_blank')
  }
}

onMounted(async () => {
  const timeout = new Promise(resolve => setTimeout(resolve, 3000))

  try {
    const headerRes = await Promise.race([api.get('/store-settings/header'), timeout])
    if (headerRes && headerRes.data?.data?.navigation) {
      const navItems: Array<{ label: string; slug: string; link: string; order: number }> = headerRes.data.data.navigation

      navItem.value = navItems.find(i => i.slug === slug.value) || null
      if (navItem.value)
        pageTitle.value = navItem.value.label
    }
  }
  catch {}

  try {
    const res = await Promise.race([api.get(`/pages/${slug.value}/by-slug`), timeout])
    if (res && res.data?.data) {
      const data = res.data.data
      if (data.title)
        pageTitle.value = data.title
      if (data.components?.length) {
        components.value = data.components
        loading.value = false

        return
      }
    }
  }
  catch {}

  try {
    const res = await Promise.race([api.get(`/store-settings/page/${slug.value}`), timeout])
    if (res && res.data?.data) {
      const data = res.data.data
      if (data.title)
        pageTitle.value = data.title
      if (data.sections?.length)
        components.value = migrateSections(data.sections)
      else if (data.content)
        components.value = migrateSections([{ type: 'html', content: data.content }])
    }
  }
  catch {}

  loading.value = false
})
</script>

<template>
  <VRow>
    <!-- Component Library (Left Panel) -->
    <VCol
      cols="12"
      md="3"
    >
      <VCard class="mb-4">
        <VCardTitle class="text-subtitle-1">
          <VIcon start>
            ri-apps-2-line
          </VIcon>
          Biblioteca de Componentes
        </VCardTitle>
        <VCardText>
          <VTextField
            v-model="componentFilter"
            prepend-inner-icon="ri-search-line"
            label="Buscar componente..."
            density="compact"
            hide-details
            class="mb-2"
          />

          <VExpansionPanels
            v-model="panelOpen"
            multiple
            variant="accordion"
          >
            <VExpansionPanel
              v-for="group in filteredGroups"
              :key="group.name"
              :value="group.name"
            >
              <VExpansionPanelTitle class="text-caption font-weight-bold">
                {{ group.name }}
              </VExpansionPanelTitle>
              <VExpansionPanelText>
                <div class="d-flex flex-wrap ga-2">
                  <VCard
                    v-for="comp in group.components"
                    :key="comp.type"
                    class="component-card"
                    flat
                    variant="outlined"
                    density="compact"
                    draggable="true"
                    @dragstart="onDragStart($event, comp.type)"
                    @dblclick="addComponent(comp.type)"
                  >
                    <VCardText class="pa-2 text-center">
                      <VIcon>{{ comp.icon }}</VIcon>
                      <div class="text-caption mt-1">
                        {{ comp.label }}
                      </div>
                    </VCardText>
                  </VCard>
                </div>
              </VExpansionPanelText>
            </VExpansionPanel>
          </VExpansionPanels>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Canvas (Center) -->
    <VCol
      cols="12"
      md="6"
    >
      <VCard>
        <VCardTitle class="d-flex align-center">
          <div class="me-3">
            <div class="text-subtitle-1 font-weight-bold">
              {{ navItem?.label || pageTitle || 'Página' }}
            </div>
            <div class="text-caption text-medium-emphasis">
              /{{ slug }}
            </div>
          </div>
          <VSpacer />
          <VBtn
            icon="ri-save-line"
            variant="text"
            color="primary"
            :loading="saving"
            @click="savePage"
          />
          <VBtn
            icon="ri-eye-line"
            variant="text"
            @click="previewPage"
          />
        </VCardTitle>

        <VDivider />

        <VCardText
          class="canvas-area pa-4"
          @drop.prevent="onDrop"
          @dragover.prevent
        >
          <div
            v-for="(component, index) in components"
            :key="component.id"
            class="component-wrapper"
            :class="{ 'is-selected': selectedComponent?.id === component.id }"
            @click="selectComponent(component)"
          >
            <div class="component-toolbar">
              <VIcon
                size="x-small"
                @click.stop="moveComponent(index, -1)"
              >
                ri-arrow-up-s-line
              </VIcon>
              <VIcon
                size="x-small"
                @click.stop="moveComponent(index, 1)"
              >
                ri-arrow-down-s-line
              </VIcon>
              <VIcon
                size="x-small"
                @click.stop="duplicateComponent(index)"
              >
                ri-file-copy-line
              </VIcon>
              <VIcon
                size="x-small"
                @click.stop="removeComponent(index)"
              >
                ri-close-line
              </VIcon>
            </div>
            <div class="component-preview pa-3">
              <div class="text-caption text-medium-emphasis mb-1">
                {{ getComponentLabel(component.type) }}
              </div>
              <component
                :is="getPreviewComponent(component.type)"
                :config="component.config"
              />
            </div>
          </div>

          <div
            v-if="!components.length"
            class="empty-canvas d-flex flex-column align-center justify-center py-12"
          >
            <VIcon
              size="64"
              color="grey-lighten-2"
            >
              ri-drag-drop-line
            </VIcon>
            <div class="text-h6 text-grey mt-4">
              Arrastra componentes aquí
            </div>
            <div class="text-caption text-grey">
              desde la biblioteca de componentes (o doble clic para añadir)
            </div>
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Config Panel (Right) -->
    <VCol
      cols="12"
      md="3"
    >
      <VCard v-if="selectedComponent">
        <VCardTitle class="text-subtitle-1">
          <VIcon start>
            ri-settings-3-line
          </VIcon>
          Configurar: {{ getComponentLabel(selectedComponent.type) }}
        </VCardTitle>
        <VDivider />
        <VCardText>
          <component
            :is="getConfigComponent(selectedComponent.type)"
            :config="selectedComponent.config"
            @update:config="updateConfig"
          />
        </VCardText>
        <VCardActions class="px-4 pb-4">
          <VBtn
            block
            color="primary"
            prepend-icon="ri-save-line"
            :loading="saving"
            @click="savePage"
          >
            Guardar página
          </VBtn>
        </VCardActions>
      </VCard>
      <VCard v-else>
        <VCardText class="text-center py-8 text-medium-emphasis">
          <VIcon size="48">
            ri-cursor-line
          </VIcon>
          <div class="mt-2">
            Selecciona un componente para configurarlo
          </div>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>

  <VSnackbar
    v-model="showSnackbar"
    :color="snackbarColor"
    :timeout="3000"
  >
    {{ snackbarMsg }}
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

<style scoped>
.component-card {
  cursor: grab;
  min-width: 80px;
  transition: all 0.2s;
}
.component-card:hover {
  border-color: rgb(var(--v-theme-primary)) !important;
  background: rgba(var(--v-theme-primary), 0.05);
}
.canvas-area {
  min-height: 500px;
  border: 2px dashed rgb(var(--v-theme-primary), 0.2);
  border-radius: 8px;
}
.component-wrapper {
  position: relative;
  border: 2px solid transparent;
  border-radius: 6px;
  margin-bottom: 8px;
  transition: all 0.2s;
}
.component-wrapper:hover,
.component-wrapper.is-selected {
  border-color: rgb(var(--v-theme-primary));
}
.component-wrapper:hover .component-toolbar {
  opacity: 1;
}
.component-toolbar {
  position: absolute;
  top: -20px;
  right: 0;
  background: rgb(var(--v-theme-primary));
  border-radius: 4px 4px 0 0;
  padding: 2px 6px;
  opacity: 0;
  transition: opacity 0.2s;
  z-index: 10;
}
.component-toolbar .v-icon {
  color: white;
  cursor: pointer;
  margin: 0 2px;
}
.component-preview {
  pointer-events: none;
}
.empty-canvas {
  pointer-events: none;
}
</style>
