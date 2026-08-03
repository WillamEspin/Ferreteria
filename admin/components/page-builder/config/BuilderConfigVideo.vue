<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="URL del video (YouTube/Vimeo/MP4)"
      :model-value="config.url"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, url: $event })"
    />
    <VSwitch
      label="Autoplay"
      :model-value="config.autoplay"
      hide-details
      @update:model-value="$emit('update:config', { ...config, autoplay: $event })"
    />
  </div>
</template>
