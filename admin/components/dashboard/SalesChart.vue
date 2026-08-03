<template>
  <VCard>
    <VCardItem>
      <VCardTitle>Ventas Mensuales</VCardTitle>
      <template #append>
        <div class="d-flex gap-2">
          <VChip size="small" label color="primary">
            <VIcon icon="ri-bar-chart-line" start size="14" />
            Ingresos
          </VChip>
        </div>
      </template>
    </VCardItem>
    <VCardText>
      <VueApexCharts
        type="bar"
        :options="chartOptions"
        :series="series"
        :height="280"
      />
    </VCardText>
  </VCard>
</template>

<script setup lang="ts">
import { useTheme } from 'vuetify'
import { computed } from 'vue'

const props = defineProps<{
  chartData: any[]
}>()

const theme = useTheme()

const primary = computed(() => theme.global.current.value.colors.primary)

const chartOptions = computed(() => ({
  chart: {
    type: 'bar',
    toolbar: { show: false },
    sparkline: { enabled: false },
  },
  colors: [primary.value],
  plotOptions: {
    bar: {
      borderRadius: 6,
      columnWidth: '45%',
    },
  },
  xaxis: {
    categories: props.chartData.map(d => d.month),
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { colors: '#999' } },
  },
  yaxis: {
    labels: {
      style: { colors: '#999' },
      formatter: (val: number) => `$${(val / 1000).toFixed(0)}k`,
    },
  },
  grid: { show: false },
  tooltip: {
    y: { formatter: (val: number) => `$${val.toLocaleString()}` },
  },
}))

const series = computed(() => [{
  name: 'Ventas',
  data: props.chartData.map(d => d.revenue),
}])
</script>
