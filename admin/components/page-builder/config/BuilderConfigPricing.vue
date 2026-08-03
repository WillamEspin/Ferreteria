<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const emit = defineEmits(['update:config'])

function updateItem(index: number, key: string, value: any) {
  const plans = [...(props.config.plans || [])]

  plans[index] = { ...plans[index], [key]: value }
  emit('update:config', { ...props.config, plans })
}

function addItem() {
  const plans = [...(props.config.plans || [])]

  plans.push({ name: 'Nuevo plan', price: '99', period: 'mes', features: ['Feature 1'], highlighted: false, button_text: 'Elegir' })
  emit('update:config', { ...props.config, plans })
}

function removeItem(index: number) {
  const plans = [...(props.config.plans || [])]

  plans.splice(index, 1)
  emit('update:config', { ...props.config, plans })
}
</script>

<template>
  <div>
    <VTextField
      label="Moneda"
      :model-value="config.currency"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, currency: $event })"
    />
    <VDivider class="mb-2" />
    <div
      v-for="(plan, index) in config.plans"
      :key="index"
      class="mb-3 pa-2 border rounded"
    >
      <div class="d-flex align-center mb-1">
        <span class="text-caption font-weight-medium flex-grow-1">Plan {{ index + 1 }}</span>
        <VBtn
          icon="ri-delete-bin-6-line"
          size="small"
          variant="text"
          color="error"
          @click="removeItem(index)"
        />
      </div>
      <VTextField
        label="Nombre"
        :model-value="plan.name"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'name', $event)"
      />
      <VTextField
        label="Precio"
        :model-value="plan.price"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'price', $event)"
      />
      <VTextField
        label="Periodo"
        :model-value="plan.period"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'period', $event)"
      />
      <VTextField
        label="Características (separadas por coma)"
        :model-value="(plan.features || []).join(', ')"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'features', ($event || '').split(',').map((f: string) => f.trim()).filter(Boolean))"
      />
      <VTextField
        label="Texto del botón"
        :model-value="plan.button_text"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'button_text', $event)"
      />
      <VSwitch
        label="Destacado"
        :model-value="plan.highlighted"
        hide-details
        density="compact"
        @update:model-value="updateItem(index, 'highlighted', $event)"
      />
    </div>
    <VBtn
      color="primary"
      variant="tonal"
      size="small"
      prepend-icon="ri-add-line"
      @click="addItem"
    >
      Añadir plan
    </VBtn>
  </div>
</template>
