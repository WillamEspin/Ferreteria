<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    class="d-flex flex-wrap justify-center"
    style="gap: 12px"
  >
    <div
      v-for="(member, index) in config.members"
      :key="index"
      class="text-center"
      style="min-width: 120px"
    >
      <VAvatar
        size="56"
        color="primary"
        variant="tonal"
        class="mb-1"
      >
        <VImg
          v-if="member.avatar"
          :src="member.avatar"
        />
        <span v-else>{{ (member.name || 'Miembro').split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase() }}</span>
      </VAvatar>
      <div class="text-body-2 font-weight-medium">
        {{ member.name }}
      </div>
      <div class="text-caption text-medium-emphasis">
        {{ member.role }}
      </div>
      <div class="d-flex justify-center gap-1">
        <VIcon
          v-if="member.twitter"
          size="small"
        >
          ri-twitter-line
        </VIcon>
        <VIcon
          v-if="member.linkedin"
          size="small"
        >
          ri-linkedin-line
        </VIcon>
        <VIcon
          v-if="member.facebook"
          size="small"
        >
          ri-facebook-line
        </VIcon>
        <VIcon
          v-if="member.instagram"
          size="small"
        >
          ri-instagram-line
        </VIcon>
      </div>
    </div>
  </div>
</template>
