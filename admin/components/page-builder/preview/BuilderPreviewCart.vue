<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <VBadge
      content="3"
      color="error"
    >
      <VBtn
        icon="ri-shopping-cart-line"
        variant="tonal"
      />
    </VBadge>
  </div>
</template>
