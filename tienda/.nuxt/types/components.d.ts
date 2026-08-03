
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T

interface _GlobalComponents {
  AuthModal: typeof import("../../components/layout/AuthModal.vue")['default']
  StoreFooter: typeof import("../../components/layout/StoreFooter.vue")['default']
  StoreHeader: typeof import("../../components/layout/StoreHeader.vue")['default']
  StorePageRenderer: typeof import("../../components/StorePageRenderer.vue")['default']
  StoreAccordion: typeof import("../../components/store/StoreAccordion.vue")['default']
  StoreAlert: typeof import("../../components/store/StoreAlert.vue")['default']
  StoreAvatar: typeof import("../../components/store/StoreAvatar.vue")['default']
  StoreBadge: typeof import("../../components/store/StoreBadge.vue")['default']
  StoreBanner: typeof import("../../components/store/StoreBanner.vue")['default']
  StoreBrands: typeof import("../../components/store/StoreBrands.vue")['default']
  StoreBreadcrumb: typeof import("../../components/store/StoreBreadcrumb.vue")['default']
  StoreButton: typeof import("../../components/store/StoreButton.vue")['default']
  StoreCarousel: typeof import("../../components/store/StoreCarousel.vue")['default']
  StoreCart: typeof import("../../components/store/StoreCart.vue")['default']
  StoreCategories: typeof import("../../components/store/StoreCategories.vue")['default']
  StoreChip: typeof import("../../components/store/StoreChip.vue")['default']
  StoreContactForm: typeof import("../../components/store/StoreContactForm.vue")['default']
  StoreCookieBanner: typeof import("../../components/store/StoreCookieBanner.vue")['default']
  StoreCountdown: typeof import("../../components/store/StoreCountdown.vue")['default']
  StoreCounter: typeof import("../../components/store/StoreCounter.vue")['default']
  StoreFeatures: typeof import("../../components/store/StoreFeatures.vue")['default']
  StoreFloatingButtons: typeof import("../../components/store/StoreFloatingButtons.vue")['default']
  StoreForm: typeof import("../../components/store/StoreForm.vue")['default']
  StoreGallery: typeof import("../../components/store/StoreGallery.vue")['default']
  StoreGoogleMaps: typeof import("../../components/store/StoreGoogleMaps.vue")['default']
  StoreHtml: typeof import("../../components/store/StoreHtml.vue")['default']
  StoreIcon: typeof import("../../components/store/StoreIcon.vue")['default']
  StoreImage: typeof import("../../components/store/StoreImage.vue")['default']
  StoreList: typeof import("../../components/store/StoreList.vue")['default']
  StoreLogos: typeof import("../../components/store/StoreLogos.vue")['default']
  StoreNews: typeof import("../../components/store/StoreNews.vue")['default']
  StoreNewsletter: typeof import("../../components/store/StoreNewsletter.vue")['default']
  StorePagination: typeof import("../../components/store/StorePagination.vue")['default']
  StorePopup: typeof import("../../components/store/StorePopup.vue")['default']
  StorePricing: typeof import("../../components/store/StorePricing.vue")['default']
  StoreProducts: typeof import("../../components/store/StoreProducts.vue")['default']
  StoreProgress: typeof import("../../components/store/StoreProgress.vue")['default']
  StorePromotions: typeof import("../../components/store/StorePromotions.vue")['default']
  StoreRating: typeof import("../../components/store/StoreRating.vue")['default']
  StoreSearch: typeof import("../../components/store/StoreSearch.vue")['default']
  StoreSeparator: typeof import("../../components/store/StoreSeparator.vue")['default']
  StoreSlider: typeof import("../../components/store/StoreSlider.vue")['default']
  StoreSnackbar: typeof import("../../components/store/StoreSnackbar.vue")['default']
  StoreSocial: typeof import("../../components/store/StoreSocial.vue")['default']
  StoreSocialLinks: typeof import("../../components/store/StoreSocialLinks.vue")['default']
  StoreSpacer: typeof import("../../components/store/StoreSpacer.vue")['default']
  StoreTable: typeof import("../../components/store/StoreTable.vue")['default']
  StoreTabs: typeof import("../../components/store/StoreTabs.vue")['default']
  StoreTeam: typeof import("../../components/store/StoreTeam.vue")['default']
  StoreTestimonials: typeof import("../../components/store/StoreTestimonials.vue")['default']
  StoreText: typeof import("../../components/store/StoreText.vue")['default']
  StoreTimeline: typeof import("../../components/store/StoreTimeline.vue")['default']
  StoreTooltip: typeof import("../../components/store/StoreTooltip.vue")['default']
  StoreVideo: typeof import("../../components/store/StoreVideo.vue")['default']
  StoreWhatsApp: typeof import("../../components/store/StoreWhatsApp.vue")['default']
  TestimonialCard: typeof import("../../components/store/TestimonialCard.vue")['default']
  NuxtWelcome: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/welcome.vue")['default']
  NuxtLayout: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  NuxtErrorBoundary: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  ClientOnly: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/client-only")['default']
  DevOnly: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/dev-only")['default']
  ServerPlaceholder: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/server-placeholder")['default']
  NuxtLink: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-link")['default']
  NuxtLoadingIndicator: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  NuxtTime: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  NuxtRouteAnnouncer: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  NuxtAnnouncer: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']
  NuxtImg: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
  NuxtPicture: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
  NuxtPage: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/pages/runtime/page")['default']
  NoScript: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['NoScript']
  Link: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Link']
  Base: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Base']
  Title: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Title']
  Meta: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Meta']
  Style: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Style']
  Head: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Head']
  Html: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Html']
  Body: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Body']
  NuxtIsland: typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-island")['default']
  LazyAuthModal: LazyComponent<typeof import("../../components/layout/AuthModal.vue")['default']>
  LazyStoreFooter: LazyComponent<typeof import("../../components/layout/StoreFooter.vue")['default']>
  LazyStoreHeader: LazyComponent<typeof import("../../components/layout/StoreHeader.vue")['default']>
  LazyStorePageRenderer: LazyComponent<typeof import("../../components/StorePageRenderer.vue")['default']>
  LazyStoreAccordion: LazyComponent<typeof import("../../components/store/StoreAccordion.vue")['default']>
  LazyStoreAlert: LazyComponent<typeof import("../../components/store/StoreAlert.vue")['default']>
  LazyStoreAvatar: LazyComponent<typeof import("../../components/store/StoreAvatar.vue")['default']>
  LazyStoreBadge: LazyComponent<typeof import("../../components/store/StoreBadge.vue")['default']>
  LazyStoreBanner: LazyComponent<typeof import("../../components/store/StoreBanner.vue")['default']>
  LazyStoreBrands: LazyComponent<typeof import("../../components/store/StoreBrands.vue")['default']>
  LazyStoreBreadcrumb: LazyComponent<typeof import("../../components/store/StoreBreadcrumb.vue")['default']>
  LazyStoreButton: LazyComponent<typeof import("../../components/store/StoreButton.vue")['default']>
  LazyStoreCarousel: LazyComponent<typeof import("../../components/store/StoreCarousel.vue")['default']>
  LazyStoreCart: LazyComponent<typeof import("../../components/store/StoreCart.vue")['default']>
  LazyStoreCategories: LazyComponent<typeof import("../../components/store/StoreCategories.vue")['default']>
  LazyStoreChip: LazyComponent<typeof import("../../components/store/StoreChip.vue")['default']>
  LazyStoreContactForm: LazyComponent<typeof import("../../components/store/StoreContactForm.vue")['default']>
  LazyStoreCookieBanner: LazyComponent<typeof import("../../components/store/StoreCookieBanner.vue")['default']>
  LazyStoreCountdown: LazyComponent<typeof import("../../components/store/StoreCountdown.vue")['default']>
  LazyStoreCounter: LazyComponent<typeof import("../../components/store/StoreCounter.vue")['default']>
  LazyStoreFeatures: LazyComponent<typeof import("../../components/store/StoreFeatures.vue")['default']>
  LazyStoreFloatingButtons: LazyComponent<typeof import("../../components/store/StoreFloatingButtons.vue")['default']>
  LazyStoreForm: LazyComponent<typeof import("../../components/store/StoreForm.vue")['default']>
  LazyStoreGallery: LazyComponent<typeof import("../../components/store/StoreGallery.vue")['default']>
  LazyStoreGoogleMaps: LazyComponent<typeof import("../../components/store/StoreGoogleMaps.vue")['default']>
  LazyStoreHtml: LazyComponent<typeof import("../../components/store/StoreHtml.vue")['default']>
  LazyStoreIcon: LazyComponent<typeof import("../../components/store/StoreIcon.vue")['default']>
  LazyStoreImage: LazyComponent<typeof import("../../components/store/StoreImage.vue")['default']>
  LazyStoreList: LazyComponent<typeof import("../../components/store/StoreList.vue")['default']>
  LazyStoreLogos: LazyComponent<typeof import("../../components/store/StoreLogos.vue")['default']>
  LazyStoreNews: LazyComponent<typeof import("../../components/store/StoreNews.vue")['default']>
  LazyStoreNewsletter: LazyComponent<typeof import("../../components/store/StoreNewsletter.vue")['default']>
  LazyStorePagination: LazyComponent<typeof import("../../components/store/StorePagination.vue")['default']>
  LazyStorePopup: LazyComponent<typeof import("../../components/store/StorePopup.vue")['default']>
  LazyStorePricing: LazyComponent<typeof import("../../components/store/StorePricing.vue")['default']>
  LazyStoreProducts: LazyComponent<typeof import("../../components/store/StoreProducts.vue")['default']>
  LazyStoreProgress: LazyComponent<typeof import("../../components/store/StoreProgress.vue")['default']>
  LazyStorePromotions: LazyComponent<typeof import("../../components/store/StorePromotions.vue")['default']>
  LazyStoreRating: LazyComponent<typeof import("../../components/store/StoreRating.vue")['default']>
  LazyStoreSearch: LazyComponent<typeof import("../../components/store/StoreSearch.vue")['default']>
  LazyStoreSeparator: LazyComponent<typeof import("../../components/store/StoreSeparator.vue")['default']>
  LazyStoreSlider: LazyComponent<typeof import("../../components/store/StoreSlider.vue")['default']>
  LazyStoreSnackbar: LazyComponent<typeof import("../../components/store/StoreSnackbar.vue")['default']>
  LazyStoreSocial: LazyComponent<typeof import("../../components/store/StoreSocial.vue")['default']>
  LazyStoreSocialLinks: LazyComponent<typeof import("../../components/store/StoreSocialLinks.vue")['default']>
  LazyStoreSpacer: LazyComponent<typeof import("../../components/store/StoreSpacer.vue")['default']>
  LazyStoreTable: LazyComponent<typeof import("../../components/store/StoreTable.vue")['default']>
  LazyStoreTabs: LazyComponent<typeof import("../../components/store/StoreTabs.vue")['default']>
  LazyStoreTeam: LazyComponent<typeof import("../../components/store/StoreTeam.vue")['default']>
  LazyStoreTestimonials: LazyComponent<typeof import("../../components/store/StoreTestimonials.vue")['default']>
  LazyStoreText: LazyComponent<typeof import("../../components/store/StoreText.vue")['default']>
  LazyStoreTimeline: LazyComponent<typeof import("../../components/store/StoreTimeline.vue")['default']>
  LazyStoreTooltip: LazyComponent<typeof import("../../components/store/StoreTooltip.vue")['default']>
  LazyStoreVideo: LazyComponent<typeof import("../../components/store/StoreVideo.vue")['default']>
  LazyStoreWhatsApp: LazyComponent<typeof import("../../components/store/StoreWhatsApp.vue")['default']>
  LazyTestimonialCard: LazyComponent<typeof import("../../components/store/TestimonialCard.vue")['default']>
  LazyNuxtWelcome: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  LazyNuxtLayout: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  LazyNuxtErrorBoundary: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  LazyClientOnly: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/client-only")['default']>
  LazyDevOnly: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/dev-only")['default']>
  LazyServerPlaceholder: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  LazyNuxtLink: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  LazyNuxtTime: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  LazyNuxtAnnouncer: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']>
  LazyNuxtImg: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
  LazyNuxtPicture: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
  LazyNuxtPage: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/pages/runtime/page")['default']>
  LazyNoScript: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  LazyLink: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Link']>
  LazyBase: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Base']>
  LazyTitle: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Title']>
  LazyMeta: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Meta']>
  LazyStyle: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Style']>
  LazyHead: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Head']>
  LazyHtml: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Html']>
  LazyBody: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Body']>
  LazyNuxtIsland: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
