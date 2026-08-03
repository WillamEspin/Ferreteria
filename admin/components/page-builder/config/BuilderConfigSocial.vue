<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <VSelect
    label="Redes sociales"
    :model-value="config.networks"
    :items="[
      { title: 'Facebook', value: 'facebook' },
      { title: 'Instagram', value: 'instagram' },
      { title: 'Twitter / X', value: 'twitter' },
      { title: 'YouTube', value: 'youtube' },
      { title: 'LinkedIn', value: 'linkedin' },
      { title: 'WhatsApp', value: 'whatsapp' },
      { title: 'TikTok', value: 'tiktok' },
      { title: 'Pinterest', value: 'pinterest' },
    ]"
    multiple
    hide-details
    @update:model-value="$emit('update:config', { ...config, networks: $event })"
  />
</template>
