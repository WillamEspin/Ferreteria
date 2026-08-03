<script setup lang="ts">
import { useTheme } from 'vuetify'
import ScrollToTop from '@core/components/ScrollToTop.vue'
import initCore from '@core/initCore'
import { initConfigStore, useConfigStore } from '@core/stores/config'
import { hexToRgb } from '@core/utils/colorConverter'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { global } = useTheme()

// ℹ️ Sync current theme with initial loader theme
initCore()
initConfigStore()

const configStore = useConfigStore()
const { isMobile } = useDevice()
if (isMobile)
  configStore.appContentLayoutNav = 'vertical'

const { dialogVisible, options, onConfirm, onCancel } = useConfirmDialog()
</script>

<template>
  <VLocaleProvider :rtl="configStore.isAppRTL">
    <!-- ℹ️ This is required to set the background color of active nav link based on currently active global theme's primary -->
    <VApp :style="`--v-global-theme-primary: ${hexToRgb(global.current.value.colors.primary)}`">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
      <ScrollToTop />

      <!-- Global confirm dialog -->
      <VDialog v-model="dialogVisible" max-width="420" persistent>
        <VCard>
          <VCardText class="text-center pa-6">
            <VIcon v-if="options.icon" :icon="options.icon" size="48" :color="options.color" class="mb-3" />
            <h3 class="text-h6 font-weight-bold mb-2">{{ options.title }}</h3>
            <p class="text-body-2 text-medium-emphasis mb-0" v-html="options.message" />
          </VCardText>
          <VCardActions class="justify-end pa-4 pt-0">
            <VBtn variant="tonal" color="secondary" @click="onCancel">{{ options.cancelText }}</VBtn>
            <VBtn :color="options.color" @click="onConfirm">{{ options.confirmText }}</VBtn>
          </VCardActions>
        </VCard>
      </VDialog>
    </VApp>
  </VLocaleProvider>
</template>
