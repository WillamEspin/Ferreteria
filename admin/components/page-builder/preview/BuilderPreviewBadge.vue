<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <VBadge
      :content="config.text || 'Nuevo'"
      :color="config.color || 'error'"
      :location="config.position || 'top-right'"
      floating
    >
      <VCard
        class="d-flex align-center justify-center"
        style="width: 96px; height: 96px"
        variant="outlined"
      >
        <span class="text-body-2 text-center pa-2">{{ config.content || 'Contenido' }}</span>
      </VCard>
    </VBadge>
  </div>
</template>
