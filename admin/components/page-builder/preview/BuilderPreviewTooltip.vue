<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <VTooltip
      :text="config.content || 'Contenido del tooltip'"
      :location="config.position || 'top'"
    >
      <template #activator="{ props }">
        <VBtn
          v-bind="props"
          variant="tonal"
          color="primary"
        >
          {{ config.text || 'Pasa el cursor' }}
        </VBtn>
      </template>
    </VTooltip>
  </div>
</template>
