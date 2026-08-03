<script setup lang="ts">

const api = useApi()
const loading = ref(true)
const saving = ref(false)
const errorMsg = ref('')
const showSnackbar = ref(false)
const snackbarColor = ref('error')
const colorPickerTarget = ref<string | null>(null)
const showColorPicker = ref(false)
const columnDialog = ref(false)
const editingColumn = ref<any>(null)
const buttonDialog = ref(false)
const editingButton = ref<any>(null)
const buttonColorPickerTarget = ref<string | null>(null)
const showButtonColorPicker = ref(false)

const floating = ref({
  enabled: true,
  orientation: 'vertical',
  buttons: [] as Array<any>,
})

const config = ref({
  background_color: '#111827',
  text_color: '#d1d5db',
  title_color: '#ffffff',
  link_color: '#9ca3af',
  link_hover_color: '#ff6f00',
  font_family: 'Inter, system-ui, sans-serif',
  columns: [] as Array<any>,
  copyright_text: '© 2026 Ferretería. Todos los derechos reservados.',
  show_copyright: true,
})

const fontOptions = [
  { title: 'Inter (Default)', value: 'Inter, system-ui, sans-serif' },
  { title: 'System UI', value: 'system-ui, -apple-system, sans-serif' },
  { title: 'Arial', value: 'Arial, Helvetica, sans-serif' },
  { title: 'Georgia', value: 'Georgia, Times New Roman, serif' },
  { title: 'Roboto', value: 'Roboto, sans-serif' },
  { title: 'Open Sans', value: 'Open Sans, sans-serif' },
  { title: 'Montserrat', value: 'Montserrat, sans-serif' },
  { title: 'Poppins', value: 'Poppins, sans-serif' },
]

const columnTypes = [
  { title: 'Acerca de', value: 'about', description: 'Texto descriptivo' },
  { title: 'Enlaces', value: 'links', description: 'Lista de enlaces' },
  { title: 'Contacto', value: 'contact', description: 'Información de contacto' },
  { title: 'Redes Sociales', value: 'social', description: 'Iconos y newsletter' },
]

const buttonTypes = [
  { title: 'WhatsApp', value: 'whatsapp', description: 'Número y mensaje' },
  { title: 'Teléfono', value: 'phone', description: 'Llamada telefónica' },
  { title: 'Email', value: 'email', description: 'Correo electrónico' },
  { title: 'Facebook', value: 'facebook', description: 'Perfil de Facebook' },
  { title: 'Instagram', value: 'instagram', description: 'Perfil de Instagram' },
  { title: 'TikTok', value: 'tiktok', description: 'Perfil de TikTok' },
  { title: 'YouTube', value: 'youtube', description: 'Canal de YouTube' },
  { title: 'Twitter/X', value: 'twitter', description: 'Perfil de X' },
  { title: 'LinkedIn', value: 'linkedin', description: 'Perfil de LinkedIn' },
  { title: 'Enlace personalizado', value: 'url', description: 'Cualquier URL' },
]

function openColumnEditor(column: any = null) {
  if (column) {
    editingColumn.value = JSON.parse(JSON.stringify(column))
  } else {
    editingColumn.value = {
      title: '', type: 'about', content: '',
      items: [], phone: '', email: '', address: '',
      show_newsletter: false, newsletter_placeholder: 'Tu email',
      newsletter_button: 'Suscribir', social_links: [],
      _editIdx: Date.now(),
    }
  }
  columnDialog.value = true
}

function saveColumn() {
  if (!editingColumn.value) return
  const idx = config.value.columns.findIndex((c: any) => c._editIdx === editingColumn.value._editIdx)
  if (idx >= 0) {
    config.value.columns[idx] = { ...editingColumn.value }
  } else {
    config.value.columns.push({ ...editingColumn.value })
  }
  config.value.columns.forEach((c: any, i: number) => { c.order = i })
  columnDialog.value = false
}

function removeColumn(index: number) {
  config.value.columns.splice(index, 1)
  config.value.columns.forEach((c: any, i: number) => { c.order = i })
}

function moveColumn(index: number, direction: number) {
  const newIndex = index + direction
  if (newIndex < 0 || newIndex >= config.value.columns.length) return
  ;[config.value.columns[index], config.value.columns[newIndex]] = [config.value.columns[newIndex], config.value.columns[index]]
  config.value.columns.forEach((c: any, i: number) => { c.order = i })
}

function openButtonEditor(button: any = null) {
  if (button) {
    editingButton.value = JSON.parse(JSON.stringify(button))
  } else {
    editingButton.value = {
      type: 'whatsapp',
      label: 'WhatsApp',
      value: '525551234567',
      message: 'Hola, ¿en qué podemos ayudarte?',
      color: '#25D366',
      _editIdx: Date.now(),
    }
  }
  buttonDialog.value = true
}

function saveButton() {
  if (!editingButton.value) return
  const idx = floating.value.buttons.findIndex((b: any) => b._editIdx === editingButton.value._editIdx)
  if (idx >= 0) {
    floating.value.buttons[idx] = { ...editingButton.value }
  } else {
    floating.value.buttons.push({ ...editingButton.value })
  }
  floating.value.buttons.forEach((b: any, i: number) => { b.order = i })
  buttonDialog.value = false
}

function removeButton(index: number) {
  floating.value.buttons.splice(index, 1)
  floating.value.buttons.forEach((b: any, i: number) => { b.order = i })
}

function moveButton(index: number, direction: number) {
  const newIndex = index + direction
  if (newIndex < 0 || newIndex >= floating.value.buttons.length) return
  ;[floating.value.buttons[index], floating.value.buttons[newIndex]] = [floating.value.buttons[newIndex], floating.value.buttons[index]]
  floating.value.buttons.forEach((b: any, i: number) => { b.order = i })
}

function openButtonColorPicker() {
  buttonColorPickerTarget.value = 'color'
  showButtonColorPicker.value = true
}

function onButtonColorPickerUpdate(v: any) {
  if (editingButton.value) editingButton.value.color = typeof v === 'string' ? v : v.hex
}

const buttonValueLabel = computed(() => {
  switch (editingButton.value?.type) {
    case 'whatsapp': return 'Número (con código de país)'
    case 'phone': return 'Teléfono'
    case 'email': return 'Correo electrónico'
    case 'url': return 'URL'
    default: return 'URL / usuario'
  }
})

const buttonValuePlaceholder = computed(() => {
  switch (editingButton.value?.type) {
    case 'whatsapp': return 'ej. 525551234567'
    case 'phone': return 'ej. 525551234567'
    case 'email': return 'ej. contacto@ferreteria.com'
    case 'url': return 'https://...'
    default: return 'ej. https://facebook.com/ferreteria'
  }
})

function onButtonTypeChange() {
  const type = editingButton.value?.type
  const defaults: Record<string, Partial<any>> = {
    whatsapp: { label: 'WhatsApp', value: '525551234567', message: 'Hola, ¿en qué podemos ayudarte?', color: '#25D366' },
    phone: { label: 'Teléfono', value: '', color: '#1d4ed8' },
    email: { label: 'Email', value: '', color: '#dc2626' },
    facebook: { label: 'Facebook', value: '', color: '#1877f2' },
    instagram: { label: 'Instagram', value: '', color: '#e4405f' },
    tiktok: { label: 'TikTok', value: '', color: '#111827' },
    youtube: { label: 'YouTube', value: '', color: '#ff0000' },
    twitter: { label: 'X', value: '', color: '#111827' },
    linkedin: { label: 'LinkedIn', value: '', color: '#0a66c2' },
    url: { label: 'Enlace', value: '', color: '#111827' },
  }
  const d = defaults[type]
  if (d) editingButton.value = { ...editingButton.value, ...d }
}

function addLinkItem(col: any) {
  if (!col.items) col.items = []
  col.items.push({ label: '', link: '/' })
}

function removeLinkItem(col: any, index: number) {
  col.items.splice(index, 1)
}

function addSocialLink(col: any) {
  if (!col.social_links) col.social_links = []
  col.social_links.push({ platform: 'facebook', url: '#', icon: 'facebook' })
}

function removeSocialLink(col: any, index: number) {
  col.social_links.splice(index, 1)
}

function openColorPicker(target: string) {
  colorPickerTarget.value = target
  showColorPicker.value = true
}

function colorVal(key: string): string {
  return (config.value as any)[key + '_color'] || ''
}

function setColor(key: string, val: string) {
  ;(config.value as any)[key + '_color'] = val
}

function onColorPickerUpdate(v: any) {
  if (colorPickerTarget.value) setColor(colorPickerTarget.value, typeof v === 'string' ? v : v.hex)
}

async function save() {
  saving.value = true
  try {
    await Promise.all([
      api.put('/store-settings/footer', { value: config.value }),
      api.put('/store-settings/floating-buttons', { value: floating.value }),
    ])
    errorMsg.value = 'Configuración guardada'
    snackbarColor.value = 'success'
    showSnackbar.value = true
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message || 'Error al guardar'
    snackbarColor.value = 'error'
    showSnackbar.value = true
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  loading.value = true
  try {
    const [footerRes, floatingRes] = await Promise.all([
      api.get('/store-settings/footer'),
      api.get('/store-settings/floating-buttons'),
    ])
    if (footerRes.data?.data) {
      config.value = { ...config.value, ...footerRes.data.data }
    }
    if (floatingRes.data?.data) {
      floating.value = { ...floating.value, ...floatingRes.data.data }
    }
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message || 'Usando valores por defecto'
    snackbarColor.value = 'warning'
    showSnackbar.value = true
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="d-flex align-center justify-space-between mb-4">
        <div>
          <h1 class="text-h4 font-weight-bold mb-1">Editor de Pie de Página</h1>
          <p class="text-medium-emphasis">Personaliza el pie de página de la tienda</p>
        </div>
        <VBtn color="primary" :loading="saving" @click="save" prepend-icon="ri-save-line">
          Guardar Cambios
        </VBtn>
      </div>
    </VCol>

    <VCol cols="12">
      <div v-if="loading" class="d-flex justify-center pa-8">
        <VProgressCircular indeterminate color="primary" size="48" />
      </div>

      <template v-if="!loading">
        <VCard class="mb-6" variant="outlined">
          <VCardText class="px-6 py-8" :style="{ fontFamily: config.font_family, background: config.background_color, color: config.text_color }">
            <div class="max-w-7xl mx-auto">
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;">
                <div v-for="col in config.columns" :key="col.title + col.type + (col._editIdx || '')">
                  <h4 v-if="col.title" style="font-weight:600;margin-bottom:12px;" :style="{ color: config.title_color }">{{ col.title }}</h4>
                  <p v-if="col.type === 'about'" class="text-body-2" :style="{ color: config.text_color }">{{ col.content }}</p>
                  <ul v-if="col.type === 'links'" style="list-style:none;padding:0;">
                    <li v-for="item in (col.items || [])" :key="item.label" class="mb-2"><span :style="{ color: config.link_color }">{{ item.label }}</span></li>
                  </ul>
                  <div v-if="col.type === 'contact'" class="text-body-2">
                    <div v-if="col.phone" class="mb-1">{{ col.phone }}</div>
                    <div v-if="col.email" class="mb-1">{{ col.email }}</div>
                    <div v-if="col.address">{{ col.address }}</div>
                  </div>
                  <div v-if="col.type === 'social'">
                    <div class="d-flex ga-2 mb-3">
                      <span v-for="link in (col.social_links || [])" :key="link.platform" class="rounded-circle d-inline-flex align-center justify-center" style="width:36px;height:36px;background:rgba(255,255,255,0.1);" :style="{ color: config.text_color }">
                        <VIcon :icon="'ri-' + (link.icon || link.platform) + '-line'" size="18" />
                      </span>
                    </div>
                    <div v-if="col.show_newsletter" class="d-flex">
                      <input :placeholder="col.newsletter_placeholder || 'Tu email'" style="flex:1;padding:8px 12px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:4px 0 0 4px;outline:none;color:inherit;font-size:14px;" readonly />
                      <span style="padding:8px 16px;border-radius:0 4px 4px 0;font-size:14px;color:#fff;" :style="{ background: config.link_hover_color }">{{ col.newsletter_button || 'Suscribir' }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="config.show_copyright" class="text-center pt-6 mt-6" style="border-top:1px solid rgba(255,255,255,0.1);" :style="{ color: config.link_color }">
                <span class="text-caption">{{ config.copyright_text }}</span>
              </div>
            </div>
          </VCardText>
        </VCard>

        <VRow>
          <VCol cols="12" md="4">
            <VCard class="mb-6" title="Colores">
              <VCardText>
                <div class="d-flex flex-column ga-4">
                  <div v-for="(label, key) in { background:'Fondo', text:'Texto', title:'Títulos', link:'Enlaces', link_hover:'Enlace hover' }" :key="key">
                    <label class="text-caption text-medium-emphasis mb-1 d-block">{{ label }}</label>
                    <div class="d-flex align-center ga-3">
                      <VAvatar :color="colorVal(key)" size="36" class="cursor-pointer border" @click="openColorPicker(key)" />
                      <VTextField :model-value="colorVal(key)" variant="outlined" density="compact" hide-details class="flex-grow-1" @update:model-value="(v: string) => setColor(key, v)" />
                    </div>
                  </div>
                </div>

                <VDialog v-model="showColorPicker" max-width="350">
                  <VCard>
                    <VCardText class="pa-4">
                      <VColorPicker
                        :model-value="colorPickerTarget ? colorVal(colorPickerTarget) : '#000000'"
                        @update:model-value="onColorPickerUpdate($event)"
                        mode="hex"
                        width="300"
                      />
                      <div class="d-flex justify-end mt-3">
                        <VBtn variant="text" @click="showColorPicker = false">Cerrar</VBtn>
                      </div>
                    </VCardText>
                  </VCard>
                </VDialog>
              </VCardText>
            </VCard>

            <VCard class="mb-6" title="Tipografía">
              <VCardText>
                <VSelect v-model="config.font_family" label="Tipografía" :items="fontOptions" item-title="title" item-value="value" variant="outlined" density="compact" hide-details />
              </VCardText>
            </VCard>
          </VCol>

          <VCol cols="12" md="8">
            <VCard class="mb-6" title="Columnas">
              <VCardText>
                <VTable density="compact">
                  <thead>
                    <tr>
                      <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase" style="width:40px">#</th>
                      <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase">Título</th>
                      <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase">Tipo</th>
                      <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase" style="width:160px">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(col, index) in config.columns" :key="col._editIdx || index">
                      <td class="text-center text-medium-emphasis">{{ index + 1 }}</td>
                      <td class="font-weight-medium">{{ col.title }}</td>
                      <td><VChip size="x-small" label color="primary">{{ columnTypes.find(t => t.value === col.type)?.title || col.type }}</VChip></td>
                      <td>
                        <div class="d-flex ga-1">
                          <IconBtn size="small" @click="openColumnEditor(col)"><VIcon icon="ri-pencil-line" size="16" /></IconBtn>
                          <IconBtn size="small" :disabled="index === 0" @click="moveColumn(index, -1)"><VIcon icon="ri-arrow-up-line" size="16" /></IconBtn>
                          <IconBtn size="small" :disabled="index === config.columns.length - 1" @click="moveColumn(index, 1)"><VIcon icon="ri-arrow-down-line" size="16" /></IconBtn>
                          <IconBtn size="small" color="error" @click="removeColumn(index)"><VIcon icon="ri-delete-bin-line" size="16" /></IconBtn>
                        </div>
                      </td>
                    </tr>
                    <tr v-if="!config.columns.length">
                      <td colspan="4" class="text-center text-medium-emphasis py-4">Sin columnas</td>
                    </tr>
                  </tbody>
                </VTable>
                <VBtn variant="tonal" color="primary" class="mt-3" size="small" prepend-icon="ri-add-line" @click="openColumnEditor()">Agregar Columna</VBtn>
              </VCardText>
            </VCard>

            <VCard title="Copyright">
              <VCardText>
                <VRow>
                  <VCol cols="12">
                    <VSwitch v-model="config.show_copyright" label="Mostrar copyright" density="compact" hide-details />
                  </VCol>
                  <VCol cols="12">
                    <VTextField v-model="config.copyright_text" label="Texto de copyright" variant="outlined" density="compact" hide-details :disabled="!config.show_copyright" />
                  </VCol>
                </VRow>
              </VCardText>
            </VCard>
          </VCol>
        </VRow>

        <VCard class="mb-6" title="Botones Flotantes">
          <VCardText>
            <VRow>
              <VCol cols="12" md="6">
                <VSwitch v-model="floating.enabled" label="Mostrar botones flotantes" density="compact" hide-details />
              </VCol>
              <VCol cols="12" md="6">
                <VSelect
                  v-model="floating.orientation"
                  label="Dirección de apilado"
                  :items="[
                    { title: 'Hacia arriba (vertical)', value: 'vertical' },
                    { title: 'Hacia la izquierda (horizontal)', value: 'horizontal' },
                  ]"
                  item-title="title"
                  item-value="value"
                  variant="outlined"
                  density="compact"
                  hide-details
                />
              </VCol>
            </VRow>
          </VCardText>

          <VCardText>
            <VTable density="compact">
              <thead>
                <tr>
                  <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase" style="width:40px">#</th>
                  <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase">Tipo</th>
                  <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase">Etiqueta</th>
                  <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase">Valor</th>
                  <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase" style="width:160px">Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(btn, index) in floating.buttons" :key="btn._editIdx || index">
                  <td class="text-center text-medium-emphasis">{{ index + 1 }}</td>
                  <td>
                    <VChip size="x-small" label color="primary">{{ buttonTypes.find(t => t.value === btn.type)?.title || btn.type }}</VChip>
                  </td>
                  <td class="font-weight-medium">{{ btn.label }}</td>
                  <td class="text-medium-emphasis">{{ btn.value }}</td>
                  <td>
                    <div class="d-flex ga-1">
                      <IconBtn size="small" @click="openButtonEditor(btn)"><VIcon icon="ri-pencil-line" size="16" /></IconBtn>
                      <IconBtn size="small" :disabled="index === 0" @click="moveButton(index, -1)"><VIcon icon="ri-arrow-up-line" size="16" /></IconBtn>
                      <IconBtn size="small" :disabled="index === floating.buttons.length - 1" @click="moveButton(index, 1)"><VIcon icon="ri-arrow-down-line" size="16" /></IconBtn>
                      <IconBtn size="small" color="error" @click="removeButton(index)"><VIcon icon="ri-delete-bin-line" size="16" /></IconBtn>
                    </div>
                  </td>
                </tr>
                <tr v-if="!floating.buttons.length">
                  <td colspan="5" class="text-center text-medium-emphasis py-4">Sin botones flotantes</td>
                </tr>
              </tbody>
            </VTable>
            <VBtn variant="tonal" color="primary" class="mt-3" size="small" prepend-icon="ri-add-line" @click="openButtonEditor()">Agregar Botón</VBtn>
            <p class="text-caption text-medium-emphasis mt-3 mb-0">
              Los botones se muestran en la esquina inferior derecha de la tienda, apilados según la dirección elegida.
            </p>
          </VCardText>
        </VCard>
      </template>
    </VCol>
  </VRow>

  <VDialog v-model="columnDialog" max-width="600">
    <VCard v-if="editingColumn">
      <VCardTitle class="d-flex align-center pa-4">
        <span class="text-h6">{{ editingColumn.title || 'Nueva Columna' }}</span>
        <VSpacer />
        <VBtn icon variant="text" size="small" @click="columnDialog = false"><VIcon icon="ri-close-line" /></VBtn>
      </VCardTitle>
      <VCardText class="pa-4 pt-0">
        <VRow>
          <VCol cols="12"><VTextField v-model="editingColumn.title" label="Título" variant="outlined" density="compact" hide-details /></VCol>
          <VCol cols="12">
            <VSelect v-model="editingColumn.type" label="Tipo" :items="columnTypes" item-title="title" item-value="value" variant="outlined" density="compact" hide-details />
          </VCol>
          <VCol v-if="editingColumn.type === 'about'" cols="12">
            <VTextarea v-model="editingColumn.content" label="Contenido" variant="outlined" density="compact" rows="3" hide-details />
          </VCol>
          <template v-if="editingColumn.type === 'links'">
            <VCol cols="12">
              <div class="d-flex align-center mb-2">
                <span class="text-caption font-weight-bold">Enlaces</span>
                <VSpacer />
                <VBtn size="x-small" variant="tonal" color="primary" @click="addLinkItem(editingColumn)"><VIcon icon="ri-add-line" size="14" />Agregar</VBtn>
              </div>
              <div v-for="(item, i) in editingColumn.items" :key="i" class="d-flex align-center ga-2 mb-2">
                <VTextField v-model="item.label" placeholder="Etiqueta" variant="outlined" density="compact" hide-details class="flex-grow-1" />
                <VTextField v-model="item.link" placeholder="/ruta" variant="outlined" density="compact" hide-details class="flex-grow-1" />
                <IconBtn size="small" color="error" @click="removeLinkItem(editingColumn, i)"><VIcon icon="ri-close-line" size="16" /></IconBtn>
              </div>
            </VCol>
          </template>
          <template v-if="editingColumn.type === 'contact'">
            <VCol cols="12"><VTextField v-model="editingColumn.phone" label="Teléfono" variant="outlined" density="compact" hide-details /></VCol>
            <VCol cols="12"><VTextField v-model="editingColumn.email" label="Email" variant="outlined" density="compact" hide-details /></VCol>
            <VCol cols="12"><VTextField v-model="editingColumn.address" label="Dirección" variant="outlined" density="compact" hide-details /></VCol>
          </template>
          <template v-if="editingColumn.type === 'social'">
            <VCol cols="12"><VSwitch v-model="editingColumn.show_newsletter" label="Newsletter" density="compact" hide-details /></VCol>
            <VCol v-if="editingColumn.show_newsletter" cols="6"><VTextField v-model="editingColumn.newsletter_placeholder" label="Placeholder" variant="outlined" density="compact" hide-details /></VCol>
            <VCol v-if="editingColumn.show_newsletter" cols="6"><VTextField v-model="editingColumn.newsletter_button" label="Botón" variant="outlined" density="compact" hide-details /></VCol>
            <VCol cols="12">
              <div class="d-flex align-center mb-2">
                <span class="text-caption font-weight-bold">Redes</span>
                <VSpacer />
                <VBtn size="x-small" variant="tonal" color="primary" @click="addSocialLink(editingColumn)"><VIcon icon="ri-add-line" size="14" />Agregar</VBtn>
              </div>
              <div v-for="(link, i) in editingColumn.social_links" :key="i" class="d-flex align-center ga-2 mb-2">
                <VSelect v-model="link.platform" :items="[
                  { title:'Facebook', value:'facebook' },{ title:'Twitter/X', value:'twitter' },
                  { title:'Instagram', value:'instagram' },{ title:'YouTube', value:'youtube' },
                  { title:'LinkedIn', value:'linkedin' },{ title:'TikTok', value:'tiktok' },
                  { title:'WhatsApp', value:'whatsapp' },
                ]" item-title="title" item-value="value" variant="outlined" density="compact" hide-details class="flex-grow-1" />
                <VTextField v-model="link.url" placeholder="URL" variant="outlined" density="compact" hide-details class="flex-grow-1" />
                <IconBtn size="small" color="error" @click="removeSocialLink(editingColumn, i)"><VIcon icon="ri-close-line" size="16" /></IconBtn>
              </div>
            </VCol>
          </template>
        </VRow>
      </VCardText>
      <VCardActions class="pa-4 pt-0">
        <VSpacer />
        <VBtn variant="outlined" @click="columnDialog = false">Cancelar</VBtn>
        <VBtn color="primary" @click="saveColumn">Guardar</VBtn>
      </VCardActions>
    </VCard>
  </VDialog>

  <VDialog v-model="buttonDialog" max-width="600">
    <VCard v-if="editingButton">
      <VCardTitle class="d-flex align-center pa-4">
        <span class="text-h6">{{ editingButton._editIdx ? 'Editar Botón' : 'Nuevo Botón' }}</span>
        <VSpacer />
        <VBtn icon variant="text" size="small" @click="buttonDialog = false"><VIcon icon="ri-close-line" /></VBtn>
      </VCardTitle>
      <VCardText class="pa-4 pt-0">
        <VRow>
          <VCol cols="12">
            <VSelect
              v-model="editingButton.type"
              label="Tipo de botón"
              :items="buttonTypes"
              item-title="title"
              item-value="value"
              variant="outlined"
              density="compact"
              hide-details
              @update:model-value="onButtonTypeChange"
            />
            <p class="text-caption text-medium-emphasis mt-1 mb-0">{{ buttonTypes.find(t => t.value === editingButton.type)?.description }}</p>
          </VCol>
          <VCol cols="12"><VTextField v-model="editingButton.label" label="Etiqueta (tooltip)" variant="outlined" density="compact" hide-details /></VCol>
          <VCol cols="12">
            <VTextField
              v-model="editingButton.value"
              :label="buttonValueLabel"
              variant="outlined"
              density="compact"
              hide-details
              :placeholder="buttonValuePlaceholder"
            />
          </VCol>
          <VCol v-if="editingButton.type === 'whatsapp'" cols="12">
            <VTextField v-model="editingButton.message" label="Mensaje predeterminado" variant="outlined" density="compact" hide-details />
          </VCol>
          <VCol cols="12">
            <label class="text-caption text-medium-emphasis mb-1 d-block">Color del botón</label>
            <div class="d-flex align-center ga-3">
              <VAvatar :color="editingButton.color || '#25D366'" size="36" class="cursor-pointer border" @click="openButtonColorPicker" />
              <VTextField v-model="editingButton.color" variant="outlined" density="compact" hide-details class="flex-grow-1" />
            </div>
          </VCol>
        </VRow>

        <VDialog v-model="showButtonColorPicker" max-width="350">
          <VCard>
            <VCardText class="pa-4">
              <VColorPicker
                :model-value="editingButton.color || '#25D366'"
                @update:model-value="onButtonColorPickerUpdate($event)"
                mode="hex"
                width="300"
              />
              <div class="d-flex justify-end mt-3">
                <VBtn variant="text" @click="showButtonColorPicker = false">Cerrar</VBtn>
              </div>
            </VCardText>
          </VCard>
        </VDialog>
      </VCardText>
      <VCardActions class="pa-4 pt-0">
        <VSpacer />
        <VBtn variant="outlined" @click="buttonDialog = false">Cancelar</VBtn>
        <VBtn color="primary" @click="saveButton">Guardar</VBtn>
      </VCardActions>
    </VCard>
  </VDialog>

  <VSnackbar v-model="showSnackbar" :timeout="4000" :color="snackbarColor">
    {{ errorMsg }}
    <template #actions>
      <VBtn variant="text" @click="showSnackbar = false">Cerrar</VBtn>
    </template>
  </VSnackbar>
</template>
