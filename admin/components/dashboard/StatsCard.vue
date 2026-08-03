<template>
  <VCard class="overflow-hidden">
    <VCardText class="position-relative">
      <div class="d-flex justify-space-between align-start">
        <div>
          <div class="text-body-2 text-medium-emphasis mb-1">{{ title }}</div>
          <div class="text-h5 font-weight-bold">
            {{ value }}
          </div>
          <slot name="extra" />
        </div>
        <VChip :color="color" size="small" label>
          <VIcon :icon="icon" start size="16" />
          <slot name="chip" />
        </VChip>
      </div>
    </VCardText>
  </VCard>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  value: string | number
  icon: string
  color: string
}>()
</script>
