<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <h2
      v-if="config.title"
      class="text-2xl font-bold mb-4"
    >
      {{ config.title }}
    </h2>
    <div class="overflow-x-auto">
      <table
        class="w-full text-left text-sm"
        :class="[config.bordered ? 'border border-gray-200' : '', config.striped ? 'divide-y divide-gray-100' : '']"
      >
        <thead>
          <tr :class="[config.striped ? 'bg-gray-50' : 'bg-orange-50']">
            <th
              v-for="(column, index) in config.columns || []"
              :key="index"
              class="px-4 py-2.5 font-semibold text-gray-700"
              :class="config.bordered ? 'border border-gray-200' : ''"
            >
              {{ column.label || `Columna ${index + 1}` }}
            </th>
          </tr>
        </thead>
        <tbody :class="config.hover ? 'divide-y divide-gray-100' : ''">
          <tr
            v-for="(row, rowIndex) in config.rows || []"
            :key="rowIndex"
            :class="config.hover ? 'hover:bg-orange-50 transition-colors' : (config.striped && rowIndex % 2 === 1 ? 'bg-gray-50' : '')"
          >
            <td
              v-for="(cell, cellIndex) in row"
              :key="cellIndex"
              class="px-4 py-2.5 text-gray-600"
              :class="config.bordered ? 'border border-gray-200' : ''"
            >
              {{ cell }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
