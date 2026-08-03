<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardTitle class="d-flex align-center">
          <span class="text-h5">Clientes</span>
          <VSpacer />
          <VTextField
            v-model="search"
            density="compact"
            placeholder="Buscar..."
            prepend-inner-icon="ri-search-line"
            variant="outlined"
            hide-details
            style="max-width: 250px"
            class="mr-2"
            clearable
            @update:model-value="loadCustomers"
          />
          <VBtn color="primary" prepend-icon="ri-add-line" @click="openCreate">Nuevo Cliente</VBtn>
        </VCardTitle>
        <VCardText>
          <VTable class="text-no-wrap">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Ciudad</th>
                <th>Pedidos</th>
                <th>Estado</th>
                <th class="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in customers" :key="c.id">
                <td>
                  <div>
                    <div class="font-weight-medium">{{ c.name }}</div>
                    <div v-if="c.document_number" class="text-caption text-medium-emphasis">
                      {{ c.document_type }} {{ c.document_number }}
                    </div>
                  </div>
                </td>
                <td>{{ c.email }}</td>
                <td>{{ c.phone || '—' }}</td>
                <td>{{ c.city || '—' }}</td>
                <td>
                  <VChip size="small" label>{{ c.orders_count || 0 }}</VChip>
                </td>
                <td>
                  <VChip :color="c.is_active ? 'success' : 'secondary'" size="small" label>
                    {{ c.is_active ? 'Activo' : 'Inactivo' }}
                  </VChip>
                </td>
                <td class="text-center">
                  <VBtn icon="ri-eye-line" size="x-small" variant="text" @click="viewDetail(c)" />
                  <VBtn icon="ri-pencil-line" size="x-small" variant="text" @click="openEdit(c)" />
                  <VBtn icon="ri-delete-bin-line" size="x-small" variant="text" color="error" @click="remove(c)" />
                </td>
              </tr>
              <tr v-if="!customers.length">
                <td colspan="7" class="text-center text-medium-emphasis py-6">No hay clientes registrados</td>
              </tr>
            </tbody>
          </VTable>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Detail Dialog -->
    <VCol cols="12">
      <VDialog v-model="detailDialog" max-width="700">
        <VCard>
          <VCardTitle>Detalle del Cliente</VCardTitle>
          <VCardText v-if="selectedCustomer">
            <VRow>
              <VCol cols="12" md="6">
                <div class="text-caption text-medium-emphasis">Nombre</div>
                <div>{{ selectedCustomer.name }}</div>
              </VCol>
              <VCol cols="12" md="6">
                <div class="text-caption text-medium-emphasis">Email</div>
                <div>{{ selectedCustomer.email }}</div>
              </VCol>
              <VCol cols="12" md="6">
                <div class="text-caption text-medium-emphasis">Teléfono</div>
                <div>{{ selectedCustomer.phone || '—' }}</div>
              </VCol>
              <VCol cols="12" md="6">
                <div class="text-caption text-medium-emphasis">WhatsApp</div>
                <div>{{ selectedCustomer.whatsapp || '—' }}</div>
              </VCol>
              <VCol cols="12" md="6">
                <div class="text-caption text-medium-emphasis">Documento</div>
                <div>{{ selectedCustomer.document_type }} {{ selectedCustomer.document_number || '—' }}</div>
              </VCol>
              <VCol cols="12" md="6">
                <div class="text-caption text-medium-emphasis">Ciudad</div>
                <div>{{ selectedCustomer.city || '—' }}</div>
              </VCol>
              <VCol cols="12" md="6">
                <div class="text-caption text-medium-emphasis">Estado / País</div>
                <div>{{ selectedCustomer.state || '—' }}, {{ selectedCustomer.country || '—' }}</div>
              </VCol>
              <VCol cols="12" md="6">
                <div class="text-caption text-medium-emphasis">Código Postal</div>
                <div>{{ selectedCustomer.zipcode || '—' }}</div>
              </VCol>
              <VCol cols="12">
                <div class="text-caption text-medium-emphasis">Dirección</div>
                <div>{{ formatAddress(selectedCustomer.address) }}</div>
              </VCol>
            </VRow>
          </VCardText>
          <VCardActions>
            <VSpacer />
            <VBtn variant="text" @click="detailDialog = false">Cerrar</VBtn>
          </VCardActions>
        </VCard>
      </VDialog>
    </VCol>

    <!-- Create Dialog -->
    <VCol cols="12">
      <VDialog v-model="createDialog" max-width="700">
        <VCard>
          <VCardTitle>Nuevo Cliente</VCardTitle>
          <VCardText>
            <VRow>
              <VCol cols="12" md="6">
                <VTextField v-model="createForm.name" label="Nombre" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="createForm.email" label="Email" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="createForm.password" label="Contraseña" type="password" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="createForm.phone" label="Teléfono" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="4">
                <VSelect v-model="createForm.document_type" label="Tipo doc." :items="docTypes" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="8">
                <VTextField v-model="createForm.document_number" label="Nº documento" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="createForm.city" label="Ciudad" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="createForm.country" label="País" hide-details="auto" />
              </VCol>
            </VRow>
          </VCardText>
          <VCardActions>
            <VSpacer />
            <VBtn variant="text" @click="createDialog = false">Cancelar</VBtn>
            <VBtn color="primary" @click="saveCreate">Crear</VBtn>
          </VCardActions>
        </VCard>
      </VDialog>
    </VCol>

    <!-- Edit Dialog -->
    <VCol cols="12">
      <VDialog v-model="editDialog" max-width="700">
        <VCard>
          <VCardTitle>Editar Cliente</VCardTitle>
          <VCardText>
            <VRow>
              <VCol cols="12" md="6">
                <VTextField v-model="form.name" label="Nombre" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="form.email" label="Email" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="form.phone" label="Teléfono" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="form.whatsapp" label="WhatsApp" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="4">
                <VSelect v-model="form.document_type" label="Tipo doc." :items="docTypes" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="8">
                <VTextField v-model="form.document_number" label="Nº documento" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="form.city" label="Ciudad" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="form.state" label="Estado / Departamento" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="form.zipcode" label="Código Postal" hide-details="auto" />
              </VCol>
              <VCol cols="12" md="6">
                <VTextField v-model="form.country" label="País" hide-details="auto" />
              </VCol>
              <VCol cols="12">
                <VTextarea v-model="form.notes" label="Notas" hide-details="auto" rows="2" />
              </VCol>
              <VCol cols="12">
                <VSwitch v-model="form.is_active" label="Activo" />
              </VCol>
            </VRow>
          </VCardText>
          <VCardActions>
            <VSpacer />
            <VBtn variant="text" @click="editDialog = false">Cancelar</VBtn>
            <VBtn color="primary" @click="save">Guardar</VBtn>
          </VCardActions>
        </VCard>
      </VDialog>
    </VCol>
  </VRow>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useConfirmDialog } from '@/composables/useConfirmDialog'
import type { Customer } from '@shared/types'

const { confirm } = useConfirmDialog()

const api = useApi()
const search = ref('')
const customers = ref<Customer[]>([])
const detailDialog = ref(false)
const editDialog = ref(false)
const createDialog = ref(false)
const selectedCustomer = ref<Customer | null>(null)

const docTypes = ['CC', 'CE', 'NIT', 'RUT', 'PAS']

const createForm = reactive({
  name: '',
  email: '',
  password: '',
  phone: '',
  document_type: '',
  document_number: '',
  city: '',
  country: '',
})

const form = reactive({
  name: '',
  email: '',
  phone: '',
  whatsapp: '',
  document_type: '',
  document_number: '',
  city: '',
  state: '',
  zipcode: '',
  country: '',
  notes: '',
  is_active: true,
})

function formatAddress(addr: any) {
  if (!addr) return '—'
  if (typeof addr === 'string') return addr
  return [addr.street, addr.number, addr.complement, addr.neighborhood].filter(Boolean).join(' ')
}

async function loadCustomers() {
  try {
    const params: any = {}
    if (search.value) params.search = search.value
    const { data } = await api.get('/customers', { params })
    customers.value = data.data || []
  } catch {
    customers.value = []
  }
}

function openCreate() {
  Object.assign(createForm, { name: '', email: '', password: '', phone: '', document_type: '', document_number: '', city: '', country: '' })
  createDialog.value = true
}

async function saveCreate() {
  await api.post('/customers', createForm)
  createDialog.value = false
  loadCustomers()
}

function viewDetail(c: Customer) {
  selectedCustomer.value = c
  detailDialog.value = true
}

function openEdit(c: Customer) {
  selectedCustomer.value = c
  Object.assign(form, {
    name: c.name || '',
    email: c.email || '',
    phone: c.phone || '',
    whatsapp: c.whatsapp || '',
    document_type: c.document_type || '',
    document_number: c.document_number || '',
    city: c.city || '',
    state: c.state || '',
    zipcode: c.zipcode || '',
    country: c.country || '',
    notes: c.notes || '',
    is_active: c.is_active,
  })
  editDialog.value = true
}

async function remove(c: Customer) {
  const ok = await confirm({ title: 'Eliminar cliente', message: `¿Eliminar cliente <strong>"${c.name}"</strong>?`, confirmText: 'Eliminar', color: 'error' })
  if (!ok) return
  await api.delete(`/customers/${c.id}`)
  loadCustomers()
}

async function save() {
  if (selectedCustomer.value) {
    await api.put(`/customers/${selectedCustomer.value.id}`, form)
  }
  editDialog.value = false
  loadCustomers()
}

onMounted(loadCustomers)
</script>
