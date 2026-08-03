<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-2">
    <div
      v-if="config.title"
      class="text-body-1 font-weight-medium mb-2"
    >
      {{ config.title }}
    </div>
    <VTable
      :density="config.dense ? 'compact' : 'default'"
      :hover="config.hover"
    >
      <thead>
        <tr>
          <th
            v-for="(column, index) in config.columns"
            :key="index"
          >
            {{ column.label || `Columna ${index + 1}` }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, rowIndex) in config.rows"
          :key="rowIndex"
        >
          <td
            v-for="(cell, cellIndex) in row"
            :key="cellIndex"
          >
            {{ cell }}
          </td>
        </tr>
      </tbody>
    </VTable>
  </div>
</template>
