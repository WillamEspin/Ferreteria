<template>
  <section class="max-w-7xl mx-auto px-4 py-12">
    <div
      class="grid gap-8"
      :class="gridClass"
    >
      <div
        v-for="(member, index) in members"
        :key="index"
        class="text-center"
      >
        <div class="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-orange-100 text-orange-700 font-bold text-2xl flex items-center justify-center">
          <img
            v-if="member.avatar"
            :src="member.avatar"
            :alt="member.name"
            class="w-full h-full object-cover"
          >
          <span v-else>{{ initials(member.name) }}</span>
        </div>
        <h3 class="font-semibold text-gray-900">{{ member.name }}</h3>
        <p class="text-sm text-gray-500">{{ member.role }}</p>
        <div class="flex justify-center gap-3 mt-3">
          <a
            v-for="network in networks(member)"
            :key="network.key"
            :href="network.url"
            target="_blank"
            rel="noopener"
            class="text-gray-400 hover:text-orange-600 transition-colors"
            :aria-label="network.key"
          >
            <StoreIcon :name="network.key" class="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const members = computed(() => props.config.members || [])

const gridClass = computed(() => {
  const columns = props.config.columns || 4
  return {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 md:grid-cols-3 lg:grid-cols-5',
    6: 'grid-cols-1 md:grid-cols-3 lg:grid-cols-6',
  }[columns] || 'grid-cols-1 md:grid-cols-4'
})

function initials(name: string): string {
  return (name || 'M').split(' ').map((word: string) => word[0]).slice(0, 2).join('').toUpperCase()
}

function networks(member: Record<string, any>): Array<{ key: string, url: string }> {
  const order = ['twitter', 'linkedin', 'facebook', 'instagram']
  return order
    .filter(key => member[key])
    .map(key => ({ key, url: member[key] }))
}
</script>
