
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


export const AuthModal: typeof import("../components/layout/AuthModal.vue")['default']
export const StoreFooter: typeof import("../components/layout/StoreFooter.vue")['default']
export const StoreHeader: typeof import("../components/layout/StoreHeader.vue")['default']
export const StorePageRenderer: typeof import("../components/StorePageRenderer.vue")['default']
export const StoreAccordion: typeof import("../components/store/StoreAccordion.vue")['default']
export const StoreAlert: typeof import("../components/store/StoreAlert.vue")['default']
export const StoreAvatar: typeof import("../components/store/StoreAvatar.vue")['default']
export const StoreBadge: typeof import("../components/store/StoreBadge.vue")['default']
export const StoreBanner: typeof import("../components/store/StoreBanner.vue")['default']
export const StoreBrands: typeof import("../components/store/StoreBrands.vue")['default']
export const StoreBreadcrumb: typeof import("../components/store/StoreBreadcrumb.vue")['default']
export const StoreButton: typeof import("../components/store/StoreButton.vue")['default']
export const StoreCarousel: typeof import("../components/store/StoreCarousel.vue")['default']
export const StoreCart: typeof import("../components/store/StoreCart.vue")['default']
export const StoreCategories: typeof import("../components/store/StoreCategories.vue")['default']
export const StoreChip: typeof import("../components/store/StoreChip.vue")['default']
export const StoreContactForm: typeof import("../components/store/StoreContactForm.vue")['default']
export const StoreCookieBanner: typeof import("../components/store/StoreCookieBanner.vue")['default']
export const StoreCountdown: typeof import("../components/store/StoreCountdown.vue")['default']
export const StoreCounter: typeof import("../components/store/StoreCounter.vue")['default']
export const StoreFeatures: typeof import("../components/store/StoreFeatures.vue")['default']
export const StoreFloatingButtons: typeof import("../components/store/StoreFloatingButtons.vue")['default']
export const StoreForm: typeof import("../components/store/StoreForm.vue")['default']
export const StoreGallery: typeof import("../components/store/StoreGallery.vue")['default']
export const StoreGoogleMaps: typeof import("../components/store/StoreGoogleMaps.vue")['default']
export const StoreHtml: typeof import("../components/store/StoreHtml.vue")['default']
export const StoreIcon: typeof import("../components/store/StoreIcon.vue")['default']
export const StoreImage: typeof import("../components/store/StoreImage.vue")['default']
export const StoreList: typeof import("../components/store/StoreList.vue")['default']
export const StoreLogos: typeof import("../components/store/StoreLogos.vue")['default']
export const StoreNews: typeof import("../components/store/StoreNews.vue")['default']
export const StoreNewsletter: typeof import("../components/store/StoreNewsletter.vue")['default']
export const StorePagination: typeof import("../components/store/StorePagination.vue")['default']
export const StorePopup: typeof import("../components/store/StorePopup.vue")['default']
export const StorePricing: typeof import("../components/store/StorePricing.vue")['default']
export const StoreProducts: typeof import("../components/store/StoreProducts.vue")['default']
export const StoreProgress: typeof import("../components/store/StoreProgress.vue")['default']
export const StorePromotions: typeof import("../components/store/StorePromotions.vue")['default']
export const StoreRating: typeof import("../components/store/StoreRating.vue")['default']
export const StoreSearch: typeof import("../components/store/StoreSearch.vue")['default']
export const StoreSeparator: typeof import("../components/store/StoreSeparator.vue")['default']
export const StoreSlider: typeof import("../components/store/StoreSlider.vue")['default']
export const StoreSnackbar: typeof import("../components/store/StoreSnackbar.vue")['default']
export const StoreSocial: typeof import("../components/store/StoreSocial.vue")['default']
export const StoreSocialLinks: typeof import("../components/store/StoreSocialLinks.vue")['default']
export const StoreSpacer: typeof import("../components/store/StoreSpacer.vue")['default']
export const StoreTable: typeof import("../components/store/StoreTable.vue")['default']
export const StoreTabs: typeof import("../components/store/StoreTabs.vue")['default']
export const StoreTeam: typeof import("../components/store/StoreTeam.vue")['default']
export const StoreTestimonials: typeof import("../components/store/StoreTestimonials.vue")['default']
export const StoreText: typeof import("../components/store/StoreText.vue")['default']
export const StoreTimeline: typeof import("../components/store/StoreTimeline.vue")['default']
export const StoreTooltip: typeof import("../components/store/StoreTooltip.vue")['default']
export const StoreVideo: typeof import("../components/store/StoreVideo.vue")['default']
export const StoreWhatsApp: typeof import("../components/store/StoreWhatsApp.vue")['default']
export const TestimonialCard: typeof import("../components/store/TestimonialCard.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtAnnouncer: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']
export const NuxtImg: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtPage: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyAuthModal: LazyComponent<typeof import("../components/layout/AuthModal.vue")['default']>
export const LazyStoreFooter: LazyComponent<typeof import("../components/layout/StoreFooter.vue")['default']>
export const LazyStoreHeader: LazyComponent<typeof import("../components/layout/StoreHeader.vue")['default']>
export const LazyStorePageRenderer: LazyComponent<typeof import("../components/StorePageRenderer.vue")['default']>
export const LazyStoreAccordion: LazyComponent<typeof import("../components/store/StoreAccordion.vue")['default']>
export const LazyStoreAlert: LazyComponent<typeof import("../components/store/StoreAlert.vue")['default']>
export const LazyStoreAvatar: LazyComponent<typeof import("../components/store/StoreAvatar.vue")['default']>
export const LazyStoreBadge: LazyComponent<typeof import("../components/store/StoreBadge.vue")['default']>
export const LazyStoreBanner: LazyComponent<typeof import("../components/store/StoreBanner.vue")['default']>
export const LazyStoreBrands: LazyComponent<typeof import("../components/store/StoreBrands.vue")['default']>
export const LazyStoreBreadcrumb: LazyComponent<typeof import("../components/store/StoreBreadcrumb.vue")['default']>
export const LazyStoreButton: LazyComponent<typeof import("../components/store/StoreButton.vue")['default']>
export const LazyStoreCarousel: LazyComponent<typeof import("../components/store/StoreCarousel.vue")['default']>
export const LazyStoreCart: LazyComponent<typeof import("../components/store/StoreCart.vue")['default']>
export const LazyStoreCategories: LazyComponent<typeof import("../components/store/StoreCategories.vue")['default']>
export const LazyStoreChip: LazyComponent<typeof import("../components/store/StoreChip.vue")['default']>
export const LazyStoreContactForm: LazyComponent<typeof import("../components/store/StoreContactForm.vue")['default']>
export const LazyStoreCookieBanner: LazyComponent<typeof import("../components/store/StoreCookieBanner.vue")['default']>
export const LazyStoreCountdown: LazyComponent<typeof import("../components/store/StoreCountdown.vue")['default']>
export const LazyStoreCounter: LazyComponent<typeof import("../components/store/StoreCounter.vue")['default']>
export const LazyStoreFeatures: LazyComponent<typeof import("../components/store/StoreFeatures.vue")['default']>
export const LazyStoreFloatingButtons: LazyComponent<typeof import("../components/store/StoreFloatingButtons.vue")['default']>
export const LazyStoreForm: LazyComponent<typeof import("../components/store/StoreForm.vue")['default']>
export const LazyStoreGallery: LazyComponent<typeof import("../components/store/StoreGallery.vue")['default']>
export const LazyStoreGoogleMaps: LazyComponent<typeof import("../components/store/StoreGoogleMaps.vue")['default']>
export const LazyStoreHtml: LazyComponent<typeof import("../components/store/StoreHtml.vue")['default']>
export const LazyStoreIcon: LazyComponent<typeof import("../components/store/StoreIcon.vue")['default']>
export const LazyStoreImage: LazyComponent<typeof import("../components/store/StoreImage.vue")['default']>
export const LazyStoreList: LazyComponent<typeof import("../components/store/StoreList.vue")['default']>
export const LazyStoreLogos: LazyComponent<typeof import("../components/store/StoreLogos.vue")['default']>
export const LazyStoreNews: LazyComponent<typeof import("../components/store/StoreNews.vue")['default']>
export const LazyStoreNewsletter: LazyComponent<typeof import("../components/store/StoreNewsletter.vue")['default']>
export const LazyStorePagination: LazyComponent<typeof import("../components/store/StorePagination.vue")['default']>
export const LazyStorePopup: LazyComponent<typeof import("../components/store/StorePopup.vue")['default']>
export const LazyStorePricing: LazyComponent<typeof import("../components/store/StorePricing.vue")['default']>
export const LazyStoreProducts: LazyComponent<typeof import("../components/store/StoreProducts.vue")['default']>
export const LazyStoreProgress: LazyComponent<typeof import("../components/store/StoreProgress.vue")['default']>
export const LazyStorePromotions: LazyComponent<typeof import("../components/store/StorePromotions.vue")['default']>
export const LazyStoreRating: LazyComponent<typeof import("../components/store/StoreRating.vue")['default']>
export const LazyStoreSearch: LazyComponent<typeof import("../components/store/StoreSearch.vue")['default']>
export const LazyStoreSeparator: LazyComponent<typeof import("../components/store/StoreSeparator.vue")['default']>
export const LazyStoreSlider: LazyComponent<typeof import("../components/store/StoreSlider.vue")['default']>
export const LazyStoreSnackbar: LazyComponent<typeof import("../components/store/StoreSnackbar.vue")['default']>
export const LazyStoreSocial: LazyComponent<typeof import("../components/store/StoreSocial.vue")['default']>
export const LazyStoreSocialLinks: LazyComponent<typeof import("../components/store/StoreSocialLinks.vue")['default']>
export const LazyStoreSpacer: LazyComponent<typeof import("../components/store/StoreSpacer.vue")['default']>
export const LazyStoreTable: LazyComponent<typeof import("../components/store/StoreTable.vue")['default']>
export const LazyStoreTabs: LazyComponent<typeof import("../components/store/StoreTabs.vue")['default']>
export const LazyStoreTeam: LazyComponent<typeof import("../components/store/StoreTeam.vue")['default']>
export const LazyStoreTestimonials: LazyComponent<typeof import("../components/store/StoreTestimonials.vue")['default']>
export const LazyStoreText: LazyComponent<typeof import("../components/store/StoreText.vue")['default']>
export const LazyStoreTimeline: LazyComponent<typeof import("../components/store/StoreTimeline.vue")['default']>
export const LazyStoreTooltip: LazyComponent<typeof import("../components/store/StoreTooltip.vue")['default']>
export const LazyStoreVideo: LazyComponent<typeof import("../components/store/StoreVideo.vue")['default']>
export const LazyStoreWhatsApp: LazyComponent<typeof import("../components/store/StoreWhatsApp.vue")['default']>
export const LazyTestimonialCard: LazyComponent<typeof import("../components/store/TestimonialCard.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtAnnouncer: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
