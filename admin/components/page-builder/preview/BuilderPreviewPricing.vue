<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    class="d-flex flex-wrap justify-center"
    style="gap: 12px"
  >
    <VCard
      v-for="(plan, index) in config.plans"
      :key="index"
      class="pa-4 text-center"
      :class="plan.highlighted ? 'border-primary' : ''"
      style="min-width: 160px; max-width: 220px"
      variant="outlined"
      :color="plan.highlighted ? 'primary' : undefined"
    >
      <div class="text-body-1 font-weight-medium">
        {{ plan.name }}
      </div>
      <div class="text-h5 font-weight-bold mt-1">
        {{ config.currency || '$' }}{{ plan.price }}
        <span
          v-if="plan.period"
          class="text-caption text-medium-emphasis"
        >
          /{{ plan.period }}
        </span>
      </div>
      <div class="my-2">
        <div
          v-for="(feature, fi) in plan.features"
          :key="fi"
          class="text-caption"
        >
          ✓ {{ feature }}
        </div>
      </div>
      <VBtn
        :color="plan.highlighted ? 'primary' : 'default'"
        size="small"
        variant="tonal"
      >
        {{ plan.button_text || 'Elegir' }}
      </VBtn>
    </VCard>
  </div>
</template>
