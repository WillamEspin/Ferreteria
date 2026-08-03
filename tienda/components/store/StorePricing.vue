<template>
  <section class="max-w-7xl mx-auto px-4 py-12">
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(plan, index) in plans"
        :key="index"
        class="rounded-2xl p-8 flex flex-col"
        :class="plan.highlighted
          ? 'bg-orange-600 text-white shadow-xl scale-[1.02]'
          : 'bg-white border border-gray-200 text-gray-900'"
      >
        <h3 class="text-lg font-semibold">{{ plan.name }}</h3>
        <div class="mt-4 flex items-end gap-1">
          <span class="text-4xl font-bold">{{ currency }}{{ plan.price }}</span>
          <span v-if="plan.period" class="mb-1 text-sm opacity-70">/{{ plan.period }}</span>
        </div>
        <ul class="mt-6 space-y-2 flex-grow">
          <li
            v-for="(feature, fi) in plan.features || []"
            :key="fi"
            class="flex items-center gap-2 text-sm"
          >
            <StoreIcon name="check" class="w-4 h-4 shrink-0" :class="plan.highlighted ? 'text-white' : 'text-orange-600'" />
            {{ feature }}
          </li>
        </ul>
        <button
          class="mt-8 px-6 py-2.5 rounded-lg font-medium transition-colors"
          :class="plan.highlighted
            ? 'bg-white text-orange-700 hover:bg-orange-50'
            : 'bg-orange-600 text-white hover:bg-orange-700'"
        >
          {{ plan.button_text || 'Elegir' }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const plans = computed(() => props.config.plans || [])
const currency = computed(() => props.config.currency || '$')
</script>
