<script setup lang="ts">
import { type ComponentConfig, componentGroups, getComponentLabel, getConfigComponent, getPreviewComponent, usePageBuilder } from '~/composables/usePageBuilder'

const route = useRoute()
const api = useApi()
const { createComponent } = usePageBuilder()

const page = ref<any>({ title: '', components: [] })
const pageTitle = ref('')
const components = ref<ComponentConfig[]>([])
const selectedComponent = ref<ComponentConfig | null>(null)
const componentFilter = ref('')
const panelOpen = ref(['General', 'Tienda', 'Datos', 'UI Componentes', 'Blog', 'Comercial', 'Contacto', 'Utilidades'])

const draggedType = ref<string | null>(null)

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

function onDragStart(event: DragEvent, type: string) {
  draggedType.value = type
  if (event.dataTransfer)
    event.dataTransfer.effectAllowed = 'copy'
}

function onDrop() {
  if (draggedType.value) {
    const comp = createComponent(draggedType.value)

    components.value.push(comp)
    selectedComponent.value = comp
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

  copy.id = `${original.type}-${Date.now()}`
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
  try {
    await api.put(`/pages/${route.params.id}`, {
      title: pageTitle.value,
      components: components.value,
    })

    // notification
  }
  catch {
    // error
  }
}

function previewPage() {
  window.open(`/pages/preview/${route.params.id}`, '_blank')
}

onMounted(async () => {
  try {
    const { data } = await api.get(`/pages/${route.params.id}`)

    page.value = data.data
    pageTitle.value = data.data.title
    components.value = data.data.components || []
  }
  catch {
    // error
  }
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
          <VTextField
            v-model="pageTitle"
            label="Título de la página"
            density="compact"
            hide-details
            variant="plain"
            class="text-h5 font-weight-bold"
          />
          <VSpacer />
          <VChip
            v-if="page.is_home"
            color="info"
            size="small"
            label
          >
            Página de inicio
          </VChip>
          <VBtn
            icon="ri-save-line"
            variant="text"
            color="primary"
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
                @click="moveComponent(index, -1)"
              >
                ri-arrow-up-s-line
              </VIcon>
              <VIcon
                size="x-small"
                @click="moveComponent(index, 1)"
              >
                ri-arrow-down-s-line
              </VIcon>
              <VIcon
                size="x-small"
                @click="duplicateComponent(index)"
              >
                ri-file-copy-line
              </VIcon>
              <VIcon
                size="x-small"
                @click="removeComponent(index)"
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
              desde la biblioteca de componentes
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
