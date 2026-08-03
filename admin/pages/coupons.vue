<script setup lang="ts">
import { nextTick, onMounted, reactive, ref } from 'vue'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { confirm } = useConfirmDialog()

const api = useApi()
const search = ref('')
const dialog = ref(false)
const editing = ref<any>(null)
const coupons = ref<any[]>([])

const defaultForm = {
  code: '',
  type: 'percentage',
  value: 0,
  min_order_amount: null as number | null,
  max_discount: null as number | null,
  usage_limit: null as number | null,
  customer_usage_limit: null as number | null,
  starts_at: '',
  expires_at: '',
  is_active: true,
  description: '',
}

const form = reactive({ ...defaultForm })

const typeOptions = [
  { text: 'Porcentaje (%)', value: 'percentage' },
  { text: 'Monto fijo ($)', value: 'fixed' },
]

function formatMoney(val: number) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val)
}

function formatDate(val: string) {
  return new Date(val).toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' })
}

async function loadCoupons() {
  try {
    const params: any = {}
    if (search.value)
      params.search = search.value
    const { data } = await api.get('/coupons', { params })

    coupons.value = data.data || []
  }
  catch {
    coupons.value = []
  }
}

function openCreate() {
  editing.value = null
  Object.assign(form, defaultForm)
  dialog.value = true
}

async function openEdit(coupon: any) {
  const ok = await confirm({ title: 'Editar cupón', message: `¿Deseas editar el cupón <strong>"${coupon.code}"</strong>?`, confirmText: 'Editar', color: 'primary', icon: 'ri-edit-line' })
  if (!ok)
    return
  editing.value = coupon
  Object.assign(form, {
    code: coupon.code,
    type: coupon.type,
    value: coupon.value,
    min_order_amount: coupon.min_order_amount,
    max_discount: coupon.max_discount,
    usage_limit: coupon.usage_limit,
    customer_usage_limit: coupon.customer_usage_limit,
    starts_at: coupon.starts_at ? coupon.starts_at.slice(0, 16) : '',
    expires_at: coupon.expires_at ? coupon.expires_at.slice(0, 16) : '',
    is_active: coupon.is_active,
    description: coupon.description || '',
  })
  await nextTick()
  dialog.value = true
}

async function duplicate(coupon: any) {
  const ok = await confirm({ title: 'Duplicar cupón', message: `¿Deseas duplicar el cupón <strong>"${coupon.code}"</strong>?`, confirmText: 'Duplicar', color: 'primary', icon: 'ri-file-copy-line' })
  if (!ok)
    return

  const payload: any = {
    ...form,
    code: `${coupon.code}-COPIA-${Date.now().toString().slice(-6)}`,
  }

  if (!payload.starts_at)
    delete payload.starts_at
  if (!payload.expires_at)
    delete payload.expires_at
  if (!payload.max_discount)
    delete payload.max_discount
  if (!payload.min_order_amount)
    delete payload.min_order_amount
  if (!payload.usage_limit)
    delete payload.usage_limit
  if (!payload.customer_usage_limit)
    delete payload.customer_usage_limit

  await api.post('/coupons', payload)
  loadCoupons()
}

async function remove(coupon: any) {
  const ok = await confirm({ title: 'Eliminar cupón', message: `¿Eliminar cupón <strong>"${coupon.code}"</strong>?`, confirmText: 'Eliminar', color: 'error' })
  if (ok) {
    await api.delete(`/coupons/${coupon.id}`)
    loadCoupons()
  }
}

async function save() {
  const payload: any = { ...form }
  if (!payload.starts_at)
    delete payload.starts_at
  if (!payload.expires_at)
    delete payload.expires_at
  if (!payload.max_discount)
    delete payload.max_discount
  if (!payload.min_order_amount)
    delete payload.min_order_amount
  if (!payload.usage_limit)
    delete payload.usage_limit
  if (!payload.customer_usage_limit)
    delete payload.customer_usage_limit

  if (editing.value)
    await api.put(`/coupons/${editing.value.id}`, payload)
  else
    await api.post('/coupons', payload)

  dialog.value = false
  editing.value = null
  loadCoupons()
}

onMounted(loadCoupons)
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardTitle class="d-flex align-center">
          <span class="text-h5">Cupones</span>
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
            @update:model-value="loadCoupons"
          />
          <VBtn
            color="primary"
            prepend-icon="ri-add-line"
            @click="openCreate"
          >
            Nuevo Cupón
          </VBtn>
        </VCardTitle>
        <VCardText>
          <VTable class="text-no-wrap">
            <thead>
              <tr>
                <th>Código</th>
                <th>Tipo</th>
                <th>Valor</th>
                <th>Mín. Pedido</th>
                <th>Usos</th>
                <th>Expira</th>
                <th>Estado</th>
                <th class="text-center">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="coupon in coupons"
                :key="coupon.id"
              >
                <td class="font-weight-bold">
                  {{ coupon.code }}
                </td>
                <td>
                  <VChip
                    size="small"
                    label
                    :color="coupon.type === 'percentage' ? 'info' : 'success'"
                  >
                    {{ coupon.type === 'percentage' ? 'Porcentaje' : 'Fijo' }}
                  </VChip>
                </td>
                <td>{{ coupon.type === 'percentage' ? `${coupon.value}%` : formatMoney(coupon.value) }}</td>
                <td>{{ coupon.min_order_amount ? formatMoney(coupon.min_order_amount) : '—' }}</td>
                <td>
                  {{ coupon.used_count || 0 }}
                  <span v-if="coupon.usage_limit"> / {{ coupon.usage_limit }}</span>
                </td>
                <td>{{ coupon.expires_at ? formatDate(coupon.expires_at) : 'Sin límite' }}</td>
                <td>
                  <VChip
                    :color="coupon.is_active ? 'success' : 'secondary'"
                    size="small"
                    label
                  >
                    {{ coupon.is_active ? 'Activo' : 'Inactivo' }}
                  </VChip>
                </td>
                <td class="text-center">
                  <VBtn
                    icon="ri-edit-line"
                    size="x-small"
                    variant="text"
                    @click="openEdit(coupon)"
                  />
                  <VBtn
                    icon="ri-file-copy-line"
                    size="x-small"
                    variant="text"
                    @click="duplicate(coupon)"
                  />
                  <VBtn
                    icon="ri-delete-bin-line"
                    size="x-small"
                    variant="text"
                    color="error"
                    @click="remove(coupon)"
                  />
                </td>
              </tr>
              <tr v-if="!coupons.length">
                <td
                  colspan="8"
                  class="text-center text-medium-emphasis py-6"
                >
                  No hay cupones registrados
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
        max-width="700"
      >
        <VCard>
          <VCardTitle>{{ editing ? 'Editar' : 'Nuevo' }} Cupón</VCardTitle>
          <VCardText>
            <VRow>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.code"
                  label="Código"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VSelect
                  v-model="form.type"
                  label="Tipo"
                  :items="typeOptions"
                  item-title="text"
                  item-value="value"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model.number="form.value"
                  label="Valor"
                  type="number"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model.number="form.min_order_amount"
                  label="Monto mínimo del pedido"
                  type="number"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model.number="form.max_discount"
                  label="Descuento máximo"
                  type="number"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model.number="form.usage_limit"
                  label="Límite de usos"
                  type="number"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model.number="form.customer_usage_limit"
                  label="Límite por cliente"
                  type="number"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.starts_at"
                  label="Válido desde"
                  type="datetime-local"
                  hide-details="auto"
                />
              </VCol>
              <VCol
                cols="12"
                md="6"
              >
                <VTextField
                  v-model="form.expires_at"
                  label="Expira el"
                  type="datetime-local"
                  hide-details="auto"
                />
              </VCol>
              <VCol cols="12">
                <VTextarea
                  v-model="form.description"
                  label="Descripción"
                  hide-details="auto"
                  rows="2"
                />
              </VCol>
              <VCol cols="12">
                <VSwitch
                  v-model="form.is_active"
                  label="Activo"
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
