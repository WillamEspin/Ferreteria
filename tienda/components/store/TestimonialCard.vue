<template>
  <div class="bg-white border border-gray-200 rounded-xl p-6 h-full flex flex-col">
    <div class="flex text-amber-500 mb-3">
      <svg
        v-for="star in rating"
        :key="star"
        viewBox="0 0 24 24"
        class="w-5 h-5"
        fill="currentColor"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
      </svg>
    </div>
    <p class="text-gray-600 italic flex-grow">"{{ item.quote }}"</p>
    <div class="flex items-center gap-3 mt-4">
      <div
        class="w-11 h-11 rounded-full overflow-hidden bg-orange-100 text-orange-700 font-semibold flex items-center justify-center"
      >
        <img
          v-if="item.avatar"
          :src="item.avatar"
          :alt="item.name"
          class="w-full h-full object-cover"
        >
        <span v-else>{{ initials }}</span>
      </div>
      <div>
        <div class="font-semibold text-gray-900">{{ item.name }}</div>
        <div class="text-sm text-gray-500">{{ item.role }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ item: Record<string, any> }>()

const rating = computed(() => Math.min(5, Number(props.item.rating || 0)))

const initials = computed(() => {
  const name = props.item.name || 'Cliente'
  return name.split(' ').map((word: string) => word[0]).slice(0, 2).join('').toUpperCase()
})
</script>
