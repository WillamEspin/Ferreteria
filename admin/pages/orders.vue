<template>
  <VRow>
    <VCol cols="12">
      <div class="d-flex align-center justify-space-between mb-4">
        <h1 class="text-h4 font-weight-bold mb-0">Pedidos</h1>
        <VBtn color="primary" @click="loadOrders" :disabled="loading" prepend-icon="ri-refresh-line" variant="outlined" size="small">
          Actualizar
        </VBtn>
      </div>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardText class="pb-0">
          <VRow align="center">
            <VCol cols="12" sm="4">
              <VTextField v-model="search" density="compact" placeholder="Buscar por número..." prepend-inner-icon="ri-search-line" variant="outlined" hide-details clearable @update:model-value="debouncedSearch" />
            </VCol>
            <VCol cols="6" sm="3">
              <VSelect v-model="statusFilter" :items="statusOptions" label="Estado" density="compact" hide-details clearable variant="outlined" />
            </VCol>
            <VCol cols="6" sm="3">
              <VSelect v-model="paymentFilter" :items="['paid', 'unpaid', 'partial', 'refunded']" label="Pago" density="compact" hide-details clearable variant="outlined" />
            </VCol>
            <VCol cols="12" sm="2" class="text-right">
              <span class="text-caption text-medium-emphasis">{{ totalItems }} pedidos</span>
            </VCol>
          </VRow>
        </VCardText>

        <VCardText>
          <VProgressLinear v-if="loading" indeterminate color="primary" class="mb-4" />

          <VTable v-if="!loading && orders.length" density="compact" class="orders-table">
            <thead>
              <tr>
                <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase" style="width:140px">Pedido</th>
                <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase">Cliente</th>
                <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase text-right" style="width:120px">Total</th>
                <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase" style="width:130px">Estado</th>
                <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase" style="width:110px">Pago</th>
                <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase" style="width:110px">Fecha</th>
                <th class="text-caption font-weight-bold text-medium-emphasis text-uppercase text-center" style="width:100px">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in orders" :key="order.id" class="cursor-pointer" @click="showDetail(order)">
                <td><code class="text-primary font-weight-medium">{{ order.order_number }}</code></td>
                <td>
                  <div class="font-weight-medium">{{ order.customer?.name || '—' }}</div>
                  <div v-if="order.customer?.email" class="text-caption text-medium-emphasis">{{ order.customer.email }}</div>
                </td>
                <td class="text-right font-weight-bold">${{ formatPrice(order.total) }}</td>
                <td>
                  <VChip :color="statusColor(order.status)" size="small" label>{{ statusLabel(order.status) }}</VChip>
                </td>
                <td>
                  <VChip :color="order.payment_status === 'paid' ? 'success' : order.payment_status === 'unpaid' ? 'warning' : 'secondary'" size="small" label variant="tonal">
                    {{ order.payment_status || '—' }}
                  </VChip>
                </td>
                <td class="text-caption">{{ formatDate(order.created_at) }}</td>
                <td class="text-center">
                  <IconBtn size="small" @click.stop="showDetail(order)"><VIcon icon="ri-eye-line" size="16" /></IconBtn>
                  <IconBtn size="small" color="error" @click.stop="confirmDelete(order)"><VIcon icon="ri-delete-bin-line" size="16" /></IconBtn>
                </td>
              </tr>
            </tbody>
          </VTable>

          <div v-if="!loading && !orders.length" class="text-center pa-8">
            <VIcon icon="ri-inbox-line" size="48" class="text-medium-emphasis mb-3" />
            <p class="text-h6 text-medium-emphasis">No hay pedidos</p>
            <p v-if="search || statusFilter || paymentFilter" class="text-body-2 text-medium-emphasis">Intenta ajustar los filtros de búsqueda</p>
          </div>

          <div v-if="totalPages > 1" class="d-flex justify-center mt-4">
            <VPagination v-model="currentPage" :length="totalPages" :total-visible="5" @update:model-value="loadOrders" />
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <!-- DETAIL DIALOG -->
    <VDialog v-model="detailDialog" max-width="700" scrollable>
      <VCard v-if="selectedOrder" class="order-detail-dialog">
        <VCardTitle class="d-flex align-center pa-4 border-bottom">
          <div>
            <span class="text-h6">{{ selectedOrder.order_number }}</span>
            <VChip :color="statusColor(selectedOrder.status)" size="small" label class="ml-2">{{ statusLabel(selectedOrder.status) }}</VChip>
          </div>
          <VSpacer />
          <VBtn icon variant="text" size="small" @click="detailDialog = false"><VIcon icon="ri-close-line" /></VBtn>
        </VCardTitle>

        <VCardText class="pa-4">
          <VRow>
            <VCol cols="12" md="6">
              <div class="text-caption text-medium-emphasis font-weight-bold mb-1">Cliente</div>
              <div class="font-weight-medium">{{ selectedOrder.customer?.name || '—' }}</div>
              <div v-if="selectedOrder.customer?.email" class="text-body-2">{{ selectedOrder.customer.email }}</div>
              <div v-if="selectedOrder.customer?.phone" class="text-body-2">{{ selectedOrder.customer.phone }}</div>
            </VCol>
            <VCol cols="12" md="6">
              <div class="text-caption text-medium-emphasis font-weight-bold mb-1">Pago</div>
              <div class="font-weight-medium">{{ selectedOrder.payment_method || '—' }}</div>
              <VChip :color="selectedOrder.payment_status === 'paid' ? 'success' : 'warning'" size="x-small" label variant="tonal" class="mt-1">
                {{ selectedOrder.payment_status || '—' }}
              </VChip>
            </VCol>
            <VCol v-if="selectedOrder.shipping_method" cols="12" md="6">
              <div class="text-caption text-medium-emphasis font-weight-bold mb-1">Envío</div>
              <div class="font-weight-medium">{{ selectedOrder.shipping_method }}</div>
              <div class="text-body-2">${{ formatPrice(selectedOrder.shipping_cost) }}</div>
            </VCol>
            <VCol v-if="selectedOrder.coupon_code" cols="12" md="6">
              <div class="text-caption text-medium-emphasis font-weight-bold mb-1">Cupón</div>
              <VChip size="x-small" color="info" label>{{ selectedOrder.coupon_code }}</VChip>
            </VCol>
          </VRow>

          <VDivider class="my-3" />

          <div class="text-caption text-medium-emphasis font-weight-bold mb-2">Productos</div>
          <VTable density="compact">
            <thead>
              <tr>
                <th class="text-caption">Producto</th>
                <th class="text-caption text-center">Cant.</th>
                <th class="text-caption text-right">Precio</th>
                <th class="text-caption text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in selectedOrder.items" :key="item.id">
                <td>
                  <div class="font-weight-medium">{{ item.product_name }}</div>
                  <div v-if="item.sku" class="text-caption text-medium-emphasis">{{ item.sku }}</div>
                </td>
                <td class="text-center">{{ item.quantity }}</td>
                <td class="text-right">${{ formatPrice(item.price) }}</td>
                <td class="text-right font-weight-medium">${{ formatPrice(item.total) }}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colspan="3" class="text-right text-caption">Subtotal</td>
                <td class="text-right">${{ formatPrice(selectedOrder.subtotal) }}</td>
              </tr>
              <tr v-if="selectedOrder.discount">
                <td colspan="3" class="text-right text-caption">Descuento</td>
                <td class="text-right text-error">-${{ formatPrice(selectedOrder.discount) }}</td>
              </tr>
              <tr v-if="selectedOrder.tax">
                <td colspan="3" class="text-right text-caption">Impuesto</td>
                <td class="text-right">${{ formatPrice(selectedOrder.tax) }}</td>
              </tr>
              <tr>
                <td colspan="3" class="text-right font-weight-bold">Total</td>
                <td class="text-right font-weight-bold text-primary text-h6">${{ formatPrice(selectedOrder.total) }}</td>
              </tr>
            </tfoot>
          </VTable>

          <VDivider class="my-3" />

          <VRow>
            <VCol v-if="selectedOrder.shipping_address" cols="12" md="6">
              <div class="text-caption text-medium-emphasis font-weight-bold mb-1">Dirección de envío</div>
              <div class="text-body-2">
                {{ selectedOrder.shipping_address.address_line1 }}<br />
                <template v-if="selectedOrder.shipping_address.address_line2">{{ selectedOrder.shipping_address.address_line2 }}<br /></template>
                {{ selectedOrder.shipping_address.city }}, {{ selectedOrder.shipping_address.state }}<br />
                {{ selectedOrder.shipping_address.zipcode }}
              </div>
            </VCol>
            <VCol v-if="selectedOrder.notes" cols="12" md="6">
              <div class="text-caption text-medium-emphasis font-weight-bold mb-1">Notas</div>
              <div class="text-body-2">{{ selectedOrder.notes }}</div>
            </VCol>
          </VRow>

          <VDivider class="my-3" />

          <div class="d-flex align-center ga-3">
            <span class="text-caption font-weight-bold">Cambiar estado:</span>
            <VSelect v-model="newStatus" :items="statusOptions" density="compact" variant="outlined" hide-details class="flex-shrink-0" style="max-width:200px" />
            <VBtn color="primary" size="small" :loading="updatingStatus" :disabled="!newStatus || newStatus === selectedOrder.status" @click="updateStatus">
              Actualizar
            </VBtn>
          </div>
        </VCardText>
      </VCard>
    </VDialog>

    <!-- DELETE CONFIRM -->
    <VDialog v-model="deleteDialog" max-width="400">
      <VCard>
        <VCardTitle class="text-error">Eliminar Pedido</VCardTitle>
        <VCardText>
          ¿Estás seguro de eliminar el pedido <strong>{{ deletingOrder?.order_number }}</strong>?<br />
          <span class="text-caption text-medium-emphasis">Esta acción no se puede deshacer.</span>
        </VCardText>
        <VCardActions>
          <VSpacer />
          <VBtn variant="text" @click="deleteDialog = false">Cancelar</VBtn>
          <VBtn color="error" :loading="deleting" @click="deleteOrder">Eliminar</VBtn>
        </VCardActions>
      </VCard>
    </VDialog>

    <VSnackbar v-model="snackbar.show" :timeout="4000" :color="snackbar.color">
      {{ snackbar.message }}
      <template #actions>
        <VBtn variant="text" @click="snackbar.show = false">Cerrar</VBtn>
      </template>
    </VSnackbar>
  </VRow>
</template>

<script setup lang="ts">
import type { Order } from '@shared/types'

const api = useApi()

const orders = ref<Order[]>([])
const loading = ref(false)
const search = ref('')
const statusFilter = ref(null)
const paymentFilter = ref(null)
const currentPage = ref(1)
const totalItems = ref(0)
const totalPages = ref(1)
const perPage = 15

const statusOptions = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

// Detail dialog
const detailDialog = ref(false)
const selectedOrder = ref<Order | null>(null)
const newStatus = ref('')
const updatingStatus = ref(false)

// Delete dialog
const deleteDialog = ref(false)
const deletingOrder = ref<Order | null>(null)
const deleting = ref(false)

const snackbar = reactive({ show: false, color: 'success' as string, message: '' })

function statusColor(s: string) {
  const colors: Record<string, string> = { pending: 'warning', processing: 'info', shipped: 'primary', delivered: 'success', cancelled: 'error' }
  return colors[s] || 'grey'
}

function statusLabel(s: string) {
  const labels: Record<string, string> = { pending: 'Pendiente', processing: 'Procesando', shipped: 'Enviado', delivered: 'Entregado', cancelled: 'Cancelado' }
  return labels[s] || s
}

let debounceTimer: ReturnType<typeof setTimeout> | null = null
function debouncedSearch() {
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => { currentPage.value = 1; loadOrders() }, 400)
}

async function loadOrders() {
  loading.value = true
  try {
    const params: Record<string, any> = { per_page: perPage, page: currentPage.value }
    if (statusFilter.value) params.status = statusFilter.value
    if (paymentFilter.value) params.payment_status = paymentFilter.value
    if (search.value) params.search = search.value
    const { data } = await api.get('/orders', { params })
    orders.value = data.data || []
    const meta = data.meta || {}
    totalItems.value = meta.total || 0
    totalPages.value = meta.last_page || 1
  } catch {
    orders.value = []
    totalItems.value = 0
    totalPages.value = 1
  } finally {
    loading.value = false
  }
}

async function showDetail(order: Order) {
  selectedOrder.value = null
  try {
    const { data } = await api.get(`/orders/${order.id}`)
    selectedOrder.value = data.data || order
    newStatus.value = selectedOrder.value.status
    detailDialog.value = true
  } catch {
    selectedOrder.value = order
    newStatus.value = order.status
    detailDialog.value = true
  }
}

async function updateStatus() {
  if (!selectedOrder.value || !newStatus.value || newStatus.value === selectedOrder.value.status) return
  updatingStatus.value = true
  try {
    await api.put(`/orders/${selectedOrder.value.id}/status`, { status: newStatus.value })
    selectedOrder.value.status = newStatus.value
    snackbar.message = 'Estado actualizado a ' + statusLabel(newStatus.value)
    snackbar.color = 'success'
    snackbar.show = true
    loadOrders()
  } catch (e: any) {
    snackbar.message = e?.response?.data?.message || 'Error al actualizar estado'
    snackbar.color = 'error'
    snackbar.show = true
  } finally {
    updatingStatus.value = false
  }
}

function confirmDelete(order: Order) {
  deletingOrder.value = order
  deleteDialog.value = true
}

async function deleteOrder() {
  if (!deletingOrder.value) return
  deleting.value = true
  try {
    await api.delete(`/orders/${deletingOrder.value.id}`)
    deleteDialog.value = false
    snackbar.message = 'Pedido eliminado'
    snackbar.color = 'success'
    snackbar.show = true
    if (detailDialog.value && selectedOrder.value?.id === deletingOrder.value.id) detailDialog.value = false
    loadOrders()
  } catch (e: any) {
    snackbar.message = e?.response?.data?.message || 'Error al eliminar'
    snackbar.color = 'error'
    snackbar.show = true
  } finally {
    deleting.value = false
    deletingOrder.value = null
  }
}

function formatPrice(p: number) { return (p || 0).toLocaleString('es-CO', { maximumFractionDigits: 0 }) }

function formatDate(d: string) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' })
}

watch(statusFilter, () => { currentPage.value = 1; loadOrders() })
watch(paymentFilter, () => { currentPage.value = 1; loadOrders() })
onMounted(loadOrders)
</script>

<style scoped>
.orders-table tbody tr:hover {
  background-color: rgba(0, 0, 0, 0.02);
}
.order-detail-dialog :deep(.border-bottom) {
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}
</style>
