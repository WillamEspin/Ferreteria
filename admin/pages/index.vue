<script setup lang="ts">
const api = useApi()

const loading = ref(true)
const stats = ref<any>({})
const recentOrders = ref<any[]>([])
const topProducts = ref<any[]>([])
const salesData = ref<any[]>([])
const weeklyData = ref<any[]>([])

const statusColor = (status: string) => {
  const colors: Record<string, string> = {
    pending: 'warning',
    processing: 'info',
    shipped: 'primary',
    delivered: 'success',
    cancelled: 'error',
  }
  return colors[status] || 'secondary'
}

const statusLabel = (status: string) => {
  const labels: Record<string, string> = {
    pending: 'Pendiente',
    processing: 'Procesando',
    shipped: 'Enviado',
    delivered: 'Entregado',
    cancelled: 'Cancelado',
  }
  return labels[status] || status
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'USD' }).format(price || 0)
}

const formatDate = (date: string) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('es-MX', { day: '2-digit', month: 'short' })
}

const changeColor = (change: number) => change >= 0 ? 'success' : 'error'
const changeIcon = (change: number) => change >= 0 ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'

onMounted(async () => {
  try {
    const [statsRes, ordersRes, productsRes, salesRes, weeklyRes] = await Promise.all([
      api.get('/dashboard/stats'),
      api.get('/dashboard/recent-orders'),
      api.get('/dashboard/top-products'),
      api.get('/dashboard/sales-chart'),
      api.get('/dashboard/weekly-orders'),
    ])
    stats.value = statsRes.data.data
    recentOrders.value = ordersRes.data.data
    topProducts.value = productsRes.data.data
    salesData.value = salesRes.data.data
    weeklyData.value = weeklyRes.data.data
  } catch {
    // Silently fail
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <VRow class="match-height">
    <!-- Sales Overview -->
    <VCol cols="12" md="6">
      <VCard>
        <VCardItem class="pb-3">
          <VCardTitle class="text-lg">
            Resumen de Ventas
          </VCardTitle>
          <VCardSubtitle class="text-subtitle-1">
            Total {{ formatPrice(stats.summary?.total_revenue || 0) }}
            <span
              class="text-caption ms-2"
              :class="changeColor(stats.summary?.revenue_change || 0)"
            >
              {{ stats.summary?.revenue_change >= 0 ? '+' : '' }}{{ stats.summary?.revenue_change || 0 }}%
            </span>
          </VCardSubtitle>
        </VCardItem>
        <VCardText>
          <VRow>
            <VCol cols="12" sm="4">
              <div class="d-flex align-center">
                <VAvatar color="primary" variant="tonal" size="42" class="me-3">
                  <VIcon icon="ri-user-star-line" />
                </VAvatar>
                <div>
                  <div class="text-h6 font-weight-bold">
                    {{ (stats.summary?.total_customers || 0).toLocaleString() }}
                  </div>
                  <div class="text-caption text-medium-emphasis">Clientes</div>
                </div>
              </div>
            </VCol>
            <VCol cols="12" sm="4">
              <div class="d-flex align-center">
                <VAvatar color="warning" variant="tonal" size="42" class="me-3">
                  <VIcon icon="ri-pie-chart-2-line" />
                </VAvatar>
                <div>
                  <div class="text-h6 font-weight-bold">
                    {{ formatPrice(stats.summary?.total_revenue || 0) }}
                  </div>
                  <div class="text-caption text-medium-emphasis">Ganancia Total</div>
                </div>
              </div>
            </VCol>
            <VCol cols="12" sm="4">
              <div class="d-flex align-center">
                <VAvatar color="info" variant="tonal" size="42" class="me-3">
                  <VIcon icon="ri-arrow-left-right-line" />
                </VAvatar>
                <div>
                  <div class="text-h6 font-weight-bold">
                    {{ formatPrice(stats.summary?.avg_order_value || 0) }}
                  </div>
                  <div class="text-caption text-medium-emphasis">Promedio/Pedido</div>
                </div>
              </div>
            </VCol>
          </VRow>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Monthly Orders Card -->
    <VCol cols="12" sm="6" md="3">
      <StatsCard
        title="Pedidos Mes"
        :value="(stats.summary?.monthly_orders || 0).toLocaleString()"
        icon="ri-shopping-cart-line"
        color="primary"
      >
        <template #extra>
          <div
            class="text-caption mt-1"
            :class="changeColor(stats.summary?.orders_change || 0)"
          >
            <VIcon :icon="changeIcon(stats.summary?.orders_change || 0)" size="16" />
            {{ Math.abs(stats.summary?.orders_change || 0) }}%
          </div>
        </template>
        <template #chip>Pedidos</template>
      </StatsCard>
    </VCol>

    <!-- Inventory Card -->
    <VCol cols="12" sm="6" md="3">
      <StatsCard
        title="Inventario"
        :value="(stats.summary?.total_products || 0).toLocaleString()"
        icon="ri-archive-line"
        color="success"
      >
        <template #extra>
          <div class="text-caption mt-1 text-success">
            <VIcon icon="ri-arrow-up-s-line" size="16" />
            {{ stats.inventory?.low_stock || 0 }} bajo stock
          </div>
        </template>
        <template #chip>Productos</template>
      </StatsCard>
    </VCol>

    <!-- Weekly Sales Chart -->
    <VCol cols="12" md="6">
      <WeeklyChart
        :weekly-data="weeklyData"
        :monthly-revenue="stats.summary?.monthly_revenue || 0"
        :revenue-change="stats.summary?.revenue_change || 0"
      />
    </VCol>

    <!-- Monthly Sales -->
    <VCol cols="12" md="3" sm="6">
      <VCard>
        <VCardText class="d-flex align-center justify-center flex-column py-6">
          <div class="text-h4 font-weight-bold text-primary mb-1">
            {{ formatPrice(stats.summary?.monthly_revenue || 0) }}
          </div>
          <div class="text-body-2 text-medium-emphasis mb-3">Ventas del Mes</div>
          <div class="d-flex align-center gap-3 w-100">
            <div class="flex-grow-1">
              <div class="d-flex justify-space-between mb-1">
                <span class="text-caption">Pendientes</span>
                <span class="text-caption">{{ stats.orders_by_status?.pending || 0 }}</span>
              </div>
              <VProgressLinear
                :model-value="(stats.orders_by_status?.pending || 0) * 10"
                color="warning"
                rounded
                height="6"
              />
            </div>
            <VDivider vertical />
            <div class="flex-grow-1">
              <div class="d-flex justify-space-between mb-1">
                <span class="text-caption">Entregados</span>
                <span class="text-caption">{{ stats.orders_by_status?.delivered || 0 }}</span>
              </div>
              <VProgressLinear
                :model-value="(stats.orders_by_status?.delivered || 0) * 10"
                color="success"
                rounded
                height="6"
              />
            </div>
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Total Orders -->
    <VCol cols="12" md="3" sm="6">
      <VCard>
        <VCardText class="d-flex align-center justify-center flex-column py-6">
          <div class="text-h4 font-weight-bold text-success mb-1">
            {{ stats.summary?.total_orders || 0 }}
          </div>
          <div class="text-body-2 text-medium-emphasis mb-3">Pedidos Totales</div>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Orders by Status -->
    <VCol cols="12" md="6">
      <VCard>
        <VCardItem>
          <VCardTitle>Estados de Pedidos</VCardTitle>
        </VCardItem>
        <VCardText>
          <VRow>
            <VCol v-for="status in ['pending', 'processing', 'shipped', 'delivered', 'cancelled']" :key="status" cols="6" sm="4" md="2.4">
              <div class="text-center">
                <VAvatar :color="statusColor(status)" variant="tonal" size="48" class="mb-2">
                  <VIcon :icon="`ri-shopping-bag-${status === 'delivered' ? 'check' : 'time'}-line`" />
                </VAvatar>
                <div class="text-h6 font-weight-bold">
                  {{ stats.orders_by_status?.[status] || 0 }}
                </div>
                <div class="text-caption text-medium-emphasis">
                  {{ statusLabel(status) }}
                </div>
              </div>
            </VCol>
          </VRow>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Sales Chart -->
    <VCol cols="12" md="6">
      <SalesChart :chart-data="salesData" />
    </VCol>

    <!-- Recent Orders -->
    <VCol cols="12" md="8">
      <VCard>
        <VCardItem>
          <VCardTitle>Pedidos Recientes</VCardTitle>
          <template #append>
            <VBtn variant="tonal" size="small" to="/orders">
              Ver Todos
            </VBtn>
          </template>
        </VCardItem>
        <VCardText class="pa-0">
          <VTable density="compact">
            <thead>
              <tr>
                <th class="text-uppercase text-caption font-weight-bold text-medium-emphasis">
                  Pedido
                </th>
                <th class="text-uppercase text-caption font-weight-bold text-medium-emphasis">
                  Cliente
                </th>
                <th class="text-uppercase text-caption font-weight-bold text-medium-emphasis">
                  Estado
                </th>
                <th class="text-uppercase text-caption font-weight-bold text-medium-emphasis text-end">
                  Total
                </th>
                <th class="text-uppercase text-caption font-weight-bold text-medium-emphasis">
                  Fecha
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in recentOrders" :key="order.id">
                <td class="font-weight-medium">
                  {{ order.order_number }}
                </td>
                <td>{{ order.customer_name }}</td>
                <td>
                  <VChip
                    :color="statusColor(order.status)"
                    size="x-small"
                    label
                  >
                    {{ statusLabel(order.status) }}
                  </VChip>
                </td>
                <td class="text-end font-weight-medium">
                  {{ formatPrice(order.total) }}
                </td>
                <td class="text-medium-emphasis">
                  {{ formatDate(order.created_at) }}
                </td>
              </tr>
              <tr v-if="!recentOrders.length && !loading">
                <td colspan="5" class="text-center text-medium-emphasis py-8">
                  No hay pedidos recientes
                </td>
              </tr>
              <tr v-if="loading">
                <td colspan="5" class="text-center py-8">
                  <VProgressCircular indeterminate color="primary" size="32" />
                </td>
              </tr>
            </tbody>
          </VTable>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Top Products -->
    <VCol cols="12" md="4">
      <VCard>
        <VCardItem>
          <VCardTitle>Productos Recientes</VCardTitle>
          <template #append>
            <VBtn variant="tonal" size="small" to="/products">
              Ver Todos
            </VBtn>
          </template>
        </VCardItem>
        <VCardText class="pa-0">
          <VList density="compact" class="pa-0">
            <VListItem
              v-for="product in topProducts"
              :key="product.id"
              class="px-4"
            >
              <VListItemTitle class="text-body-2 font-weight-medium">
                {{ product.name }}
              </VListItemTitle>
              <VListItemSubtitle class="text-caption">
                {{ product.brand }} | {{ product.category }}
              </VListItemSubtitle>
              <template #append>
                <div class="text-end">
                  <div class="text-body-2 font-weight-bold text-primary">
                    {{ formatPrice(product.price) }}
                  </div>
                  <VChip
                    :color="product.stock > 0 ? 'success' : 'error'"
                    size="x-small"
                    label
                    class="mt-1"
                  >
                    Stock: {{ product.stock }}
                  </VChip>
                </div>
              </template>
            </VListItem>
            <VListItem v-if="!topProducts.length && !loading">
              <VListItemTitle class="text-medium-emphasis text-center">
                No hay productos
              </VListItemTitle>
            </VListItem>
            <VListItem v-if="loading">
              <div class="d-flex justify-center py-4">
                <VProgressCircular indeterminate color="primary" size="32" />
              </div>
            </VListItem>
          </VList>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Quick Stats -->
    <VCol cols="12" md="4">
      <VCard>
        <VCardItem>
          <VCardTitle>Resumen Rápido</VCardTitle>
        </VCardItem>
        <VCardText>
          <VList density="compact">
            <VListItem>
              <template #prepend>
                <VAvatar color="primary" variant="tonal" size="36">
                  <VIcon icon="ri-shopping-cart-line" size="20" />
                </VAvatar>
              </template>
              <VListItemTitle class="text-body-2">Total Pedidos</VListItemTitle>
              <template #append>
                <span class="font-weight-bold">{{ stats.summary?.total_orders || 0 }}</span>
              </template>
            </VListItem>
            <VListItem>
              <template #prepend>
                <VAvatar color="success" variant="tonal" size="36">
                  <VIcon icon="ri-money-dollar-circle-line" size="20" />
                </VAvatar>
              </template>
              <VListItemTitle class="text-body-2">Ingresos Totales</VListItemTitle>
              <template #append>
                <span class="font-weight-bold text-success">{{ formatPrice(stats.summary?.total_revenue || 0) }}</span>
              </template>
            </VListItem>
            <VListItem>
              <template #prepend>
                <VAvatar color="info" variant="tonal" size="36">
                  <VIcon icon="ri-group-line" size="20" />
                </VAvatar>
              </template>
              <VListItemTitle class="text-body-2">Clientes Totales</VListItemTitle>
              <template #append>
                <span class="font-weight-bold">{{ stats.summary?.total_customers || 0 }}</span>
              </template>
            </VListItem>
            <VListItem>
              <template #prepend>
                <VAvatar color="warning" variant="tonal" size="36">
                  <VIcon icon="ri-newspaper-line" size="20" />
                </VAvatar>
              </template>
              <VListItemTitle class="text-body-2">Productos</VListItemTitle>
              <template #append>
                <span class="font-weight-bold">{{ stats.summary?.total_products || 0 }}</span>
              </template>
            </VListItem>
            <VDivider class="my-2" />
            <VListItem>
              <template #prepend>
                <VAvatar color="error" variant="tonal" size="36">
                  <VIcon icon="ri-alert-line" size="20" />
                </VAvatar>
              </template>
              <VListItemTitle class="text-body-2">Stock Bajo</VListItemTitle>
              <template #append>
                <VChip color="warning" size="x-small" label>
                  {{ stats.inventory?.low_stock || 0 }}
                </VChip>
              </template>
            </VListItem>
            <VListItem>
              <template #prepend>
                <VAvatar color="error" variant="tonal" size="36">
                  <VIcon icon="ri-error-warning-line" size="20" />
                </VAvatar>
              </template>
              <VListItemTitle class="text-body-2">Sin Stock</VListItemTitle>
              <template #append>
                <VChip color="error" size="x-small" label>
                  {{ stats.inventory?.out_of_stock || 0 }}
                </VChip>
              </template>
            </VListItem>
          </VList>
        </VCardText>
      </VCard>
    </VCol>

    <!-- New Customers -->
    <VCol cols="12" md="4">
      <VCard>
        <VCardItem>
          <VCardTitle>Nuevos Clientes</VCardTitle>
        </VCardItem>
        <VCardText class="d-flex flex-column align-center justify-center py-4">
          <VAvatar color="success" variant="tonal" size="80" class="mb-4">
            <VIcon icon="ri-user-add-line" size="40" />
          </VAvatar>
          <div class="text-h3 font-weight-bold text-success mb-1">
            {{ stats.summary?.new_customers_month || 0 }}
          </div>
          <div class="text-body-2 text-medium-emphasis mb-3">este mes</div>
          <VBtn
            variant="tonal"
            size="small"
            color="primary"
            to="/customers"
          >
            <VIcon icon="ri-user-line" start size="18" />
            Ver Clientes
          </VBtn>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>

<style lang="scss">
@use "@core/scss/template/libs/apex-chart.scss";

.match-height {
  > .v-col {
    display: flex;
    > .v-card {
      width: 100%;
    }
  }
}
</style>
