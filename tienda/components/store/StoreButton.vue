<template>
  <section class="max-w-7xl mx-auto px-4 py-6 flex" :class="config.block ? 'w-full' : 'justify-center'">
    <a
      v-if="isExternalLink"
      :href="linkHref"
      target="_blank"
      rel="noopener"
      class="inline-flex items-center gap-2 rounded-lg font-medium transition-colors"
      :class="[sizeClass, variantClass, config.block ? 'w-full justify-center' : '']"
    >
      <StoreIcon
        v-if="config.icon"
        :name="config.icon"
        class="w-5 h-5"
      />
      {{ config.text || 'Click aquí' }}
    </a>
    <NuxtLink
      v-else
      :to="linkHref || '#'"
      :style="scrollStyle"
      class="inline-flex items-center gap-2 rounded-lg font-medium transition-colors"
      :class="[sizeClass, variantClass, config.block ? 'w-full justify-center' : '']"
      @click="handleAction"
    >
      <StoreIcon
        v-if="config.icon"
        :name="config.icon"
        class="w-5 h-5"
      />
      {{ config.text || 'Click aquí' }}
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const sizeClass = computed(() => {
  const size = props.config.size || 'medium'
  return {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-6 py-2.5',
    large: 'px-8 py-3.5 text-lg',
  }[size] || 'px-6 py-2.5'
})

const variantClass = computed(() => {
  const variant = props.config.variant || 'primary'
  const map: Record<string, string> = {
    primary: 'bg-orange-600 text-white hover:bg-orange-700',
    success: 'bg-green-600 text-white hover:bg-green-700',
    info: 'bg-blue-600 text-white hover:bg-blue-700',
    warning: 'bg-amber-500 text-white hover:bg-amber-600',
    error: 'bg-red-600 text-white hover:bg-red-700',
    dark: 'bg-gray-900 text-white hover:bg-gray-800',
    outline: 'border border-orange-600 text-orange-600 hover:bg-orange-50',
    text: 'text-orange-600 hover:bg-orange-50',
  }
  return map[variant] || map.primary
})

const isExternalLink = computed(() => {
  const action = props.config.action || 'link'
  return ['whatsapp', 'mailto', 'tel'].includes(action) || /^https?:\/\//.test(props.config.link || '')
})

const linkHref = computed(() => {
  const action = props.config.action || 'link'
  switch (action) {
    case 'whatsapp': {
      const number = props.config.whatsapp_number || ''
      const text = encodeURIComponent(props.config.message || 'Hola!')
      return `https://wa.me/${number}?text=${text}`
    }
    case 'mailto': {
      const subject = encodeURIComponent(props.config.subject || '')
      return `mailto:${props.config.email || ''}?subject=${subject}`
    }
    case 'tel':
      return `tel:${props.config.phone || ''}`
    case 'scroll':
      return props.config.link || '#'
    default:
      return props.config.link || '#'
  }
})

const scrollStyle = computed(() => {
  if (props.config.action === 'scroll')
    return { cursor: 'pointer' }
  return {}
})

function handleAction() {
  if (props.config.action === 'scroll' && props.config.link) {
    const el = document.querySelector(props.config.link)
    el?.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>
