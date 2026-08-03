<template>
  <VCard color="primary">
    <VCardItem class="pb-2">
      <VCardTitle class="text-white">
        Ventas Semanales
      </VCardTitle>
      <VCardSubtitle class="text-white text-subtitle-1">
        Total {{ formatPrice(monthlyRevenue) }} este mes
        <span class="text-caption ms-2 text-success">
          +{{ Math.abs(revenueChange) }}%
        </span>
      </VCardSubtitle>
    </VCardItem>
    <VCardText>
      <VueApexCharts
        type="bar"
        :options="chartOptions"
        :series="series"
        :height="180"
      />
    </VCardText>
  </VCard>
</template>

<script setup lang="ts">
import { useTheme } from 'vuetify'
import { computed } from 'vue'

const props = defineProps<{
  weeklyData: any[]
  monthlyRevenue?: number
  revenueChange?: number
}>()

const theme = useTheme()

const info = computed(() => theme.global.current.value.colors.info)

const chartOptions = computed(() => ({
  chart: {
    type: 'bar',
    toolbar: { show: false },
  },
  colors: [info.value],
  plotOptions: {
    bar: {
      borderRadius: 8,
      columnWidth: '55%',
    },
  },
  xaxis: {
    categories: props.weeklyData.map(d => d.day),
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { colors: '#999' } },
  },
  yaxis: { show: false },
  grid: { show: false },
}))

const series = computed(() => [{
  name: 'Pedidos',
  data: props.weeklyData.map(d => d.count),
}])

function formatPrice(val: number) {
  return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'USD' }).format(val || 0)
}
</script>
