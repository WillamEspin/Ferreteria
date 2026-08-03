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
    <div
      v-for="(field, index) in config.fields"
      :key="index"
      class="mb-2"
    >
      <VTextField
        v-if="['text', 'email', 'tel', 'number', 'date'].includes(field.type)"
        :label="field.label"
        :type="field.type"
        :placeholder="field.placeholder"
        :required="field.required"
        density="compact"
        hide-details
      />
      <VTextarea
        v-else-if="field.type === 'textarea'"
        :label="field.label"
        :placeholder="field.placeholder"
        :required="field.required"
        density="compact"
        hide-details
        rows="2"
      />
      <VSelect
        v-else-if="field.type === 'select'"
        :label="field.label"
        :items="field.options || []"
        density="compact"
        hide-details
      />
      <VCheckbox
        v-else-if="field.type === 'checkbox'"
        :label="field.label"
        density="compact"
        hide-details
      />
      <VSwitch
        v-else-if="field.type === 'switch'"
        :label="field.label"
        density="compact"
        hide-details
      />
      <VRadioGroup
        v-else-if="field.type === 'radio'"
        :label="field.label"
        density="compact"
        hide-details
      >
        <VRadio
          v-for="option in field.options || []"
          :key="option"
          :label="option"
          :value="option"
        />
      </VRadioGroup>
    </div>
    <VBtn
      color="primary"
      density="compact"
    >
      {{ config.submit_text || 'Enviar' }}
    </VBtn>
  </div>
</template>
