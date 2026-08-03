<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const emit = defineEmits(['update:config'])

function updateColumn(index: number, key: string, value: any) {
  const columns = [...(props.config.columns || [])]

  columns[index] = { ...columns[index], [key]: value }
  emit('update:config', { ...props.config, columns })
}

function addColumn() {
  const columns = [...(props.config.columns || [])]

  columns.push({ label: `Columna ${columns.length + 1}` })
  emit('update:config', { ...props.config, columns })
}

function removeColumn(index: number) {
  const columns = [...(props.config.columns || [])]

  columns.splice(index, 1)
  emit('update:config', { ...props.config, columns })
}

function updateCell(rowIndex: number, cellIndex: number, value: string) {
  const rows = [...(props.config.rows || [])]

  rows[rowIndex] = [...rows[rowIndex]]
  rows[rowIndex][cellIndex] = value
  emit('update:config', { ...props.config, rows })
}

function addRow() {
  const rows = [...(props.config.rows || [])]
  const count = props.config.columns?.length || 1

  rows.push(Array(count).fill(''))
  emit('update:config', { ...props.config, rows })
}

function removeRow(index: number) {
  const rows = [...(props.config.rows || [])]

  rows.splice(index, 1)
  emit('update:config', { ...props.config, rows })
}
</script>

<template>
  <div>
    <VTextField
      label="Título"
      :model-value="config.title"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, title: $event })"
    />
    <VSwitch
      label="Filas alternas"
      :model-value="config.striped"
      hide-details
      class="mb-1"
      @update:model-value="$emit('update:config', { ...config, striped: $event })"
    />
    <VSwitch
      label="Resaltar al pasar"
      :model-value="config.hover"
      hide-details
      class="mb-1"
      @update:model-value="$emit('update:config', { ...config, hover: $event })"
    />
    <VSwitch
      label="Compacta"
      :model-value="config.dense"
      hide-details
      class="mb-1"
      @update:model-value="$emit('update:config', { ...config, dense: $event })"
    />
    <VSwitch
      label="Bordeada"
      :model-value="config.bordered"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, bordered: $event })"
    />
    <VDivider class="mb-2" />
    <span class="text-caption font-weight-medium">Columnas</span>
    <div
      v-for="(column, index) in config.columns"
      :key="index"
      class="d-flex align-center mb-1"
    >
      <VTextField
        :label="`Columna ${index + 1}`"
        :model-value="column.label"
        hide-details
        density="compact"
        class="me-2 flex-grow-1"
        @update:model-value="updateColumn(index, 'label', $event)"
      />
      <VBtn
        icon="ri-delete-bin-6-line"
        size="small"
        variant="text"
        color="error"
        @click="removeColumn(index)"
      />
    </div>
    <VBtn
      color="primary"
      variant="tonal"
      size="small"
      prepend-icon="ri-add-line"
      class="mb-3"
      @click="addColumn"
    >
      Añadir columna
    </VBtn>
    <span class="text-caption font-weight-medium">Filas</span>
    <div
      v-for="(row, rowIndex) in config.rows"
      :key="rowIndex"
      class="mb-2 pa-2 border rounded"
    >
      <div class="d-flex align-center mb-1">
        <span class="text-caption flex-grow-1">Fila {{ rowIndex + 1 }}</span>
        <VBtn
          icon="ri-delete-bin-6-line"
          size="small"
          variant="text"
          color="error"
          @click="removeRow(rowIndex)"
        />
      </div>
      <div
        v-for="(cell, cellIndex) in row"
        :key="cellIndex"
        class="mb-1"
      >
        <VTextField
          :label="`Celda ${cellIndex + 1}`"
          :model-value="cell"
          hide-details
          density="compact"
          @update:model-value="updateCell(rowIndex, cellIndex, $event)"
        />
      </div>
    </div>
    <VBtn
      color="primary"
      variant="tonal"
      size="small"
      prepend-icon="ri-add-line"
      @click="addRow"
    >
      Añadir fila
    </VBtn>
  </div>
</template>
