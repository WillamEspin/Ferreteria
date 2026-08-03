<template>
  <div>
    <component
      v-for="component in components"
      :key="component.id"
      :is="getComponent(component.type)"
      :config="component.config"
    />
  </div>
</template>

<script setup lang="ts">
import { usePageRenderer } from '~/composables/usePageRenderer'

const props = defineProps<{
  components: Array<{ id: string; type: string; config: Record<string, any> }>
}>()

const { getComponent } = usePageRenderer()
</script>
