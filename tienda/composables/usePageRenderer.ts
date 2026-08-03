import StoreHeader from '~/components/layout/StoreHeader.vue'
import StoreFooter from '~/components/layout/StoreFooter.vue'
import StoreAccordion from '~/components/store/StoreAccordion.vue'
import StoreAlert from '~/components/store/StoreAlert.vue'
import StoreAvatar from '~/components/store/StoreAvatar.vue'
import StoreBadge from '~/components/store/StoreBadge.vue'
import StoreBanner from '~/components/store/StoreBanner.vue'
import StoreBrands from '~/components/store/StoreBrands.vue'
import StoreBreadcrumb from '~/components/store/StoreBreadcrumb.vue'
import StoreButton from '~/components/store/StoreButton.vue'
import StoreCarousel from '~/components/store/StoreCarousel.vue'
import StoreCart from '~/components/store/StoreCart.vue'
import StoreCategories from '~/components/store/StoreCategories.vue'
import StoreChip from '~/components/store/StoreChip.vue'
import StoreContactForm from '~/components/store/StoreContactForm.vue'
import StoreCookieBanner from '~/components/store/StoreCookieBanner.vue'
import StoreCounter from '~/components/store/StoreCounter.vue'
import StoreCountdown from '~/components/store/StoreCountdown.vue'
import StoreFeatures from '~/components/store/StoreFeatures.vue'
import StoreForm from '~/components/store/StoreForm.vue'
import StoreGallery from '~/components/store/StoreGallery.vue'
import StoreGoogleMaps from '~/components/store/StoreGoogleMaps.vue'
import StoreHtml from '~/components/store/StoreHtml.vue'
import StoreImage from '~/components/store/StoreImage.vue'
import StoreList from '~/components/store/StoreList.vue'
import StoreLogos from '~/components/store/StoreLogos.vue'
import StoreNews from '~/components/store/StoreNews.vue'
import StoreNewsletter from '~/components/store/StoreNewsletter.vue'
import StorePagination from '~/components/store/StorePagination.vue'
import StorePopup from '~/components/store/StorePopup.vue'
import StorePricing from '~/components/store/StorePricing.vue'
import StoreProducts from '~/components/store/StoreProducts.vue'
import StoreProgress from '~/components/store/StoreProgress.vue'
import StorePromotions from '~/components/store/StorePromotions.vue'
import StoreRating from '~/components/store/StoreRating.vue'
import StoreSearch from '~/components/store/StoreSearch.vue'
import StoreSeparator from '~/components/store/StoreSeparator.vue'
import StoreSlider from '~/components/store/StoreSlider.vue'
import StoreSnackbar from '~/components/store/StoreSnackbar.vue'
import StoreSocial from '~/components/store/StoreSocial.vue'
import StoreSpacer from '~/components/store/StoreSpacer.vue'
import StoreTable from '~/components/store/StoreTable.vue'
import StoreTabs from '~/components/store/StoreTabs.vue'
import StoreTeam from '~/components/store/StoreTeam.vue'
import StoreTestimonials from '~/components/store/StoreTestimonials.vue'
import StoreText from '~/components/store/StoreText.vue'
import StoreTimeline from '~/components/store/StoreTimeline.vue'
import StoreTooltip from '~/components/store/StoreTooltip.vue'
import StoreVideo from '~/components/store/StoreVideo.vue'
import StoreWhatsApp from '~/components/store/StoreWhatsApp.vue'

const componentMap: Record<string, any> = {
  header: StoreHeader,
  footer: StoreFooter,
  banner: StoreBanner,
  slider: StoreSlider,
  products: StoreProducts,
  categories: StoreCategories,
  brands: StoreBrands,
  promotions: StorePromotions,
  news: StoreNews,
  text: StoreText,
  image: StoreImage,
  video: StoreVideo,
  button: StoreButton,
  html: StoreHtml,
  separator: StoreSeparator,
  spacer: StoreSpacer,
  gallery: StoreGallery,
  carousel: StoreCarousel,
  breadcrumb: StoreBreadcrumb,
  search: StoreSearch,
  cart: StoreCart,
  contact_form: StoreContactForm,
  google_maps: StoreGoogleMaps,
  whatsapp: StoreWhatsApp,
  social: StoreSocial,
  newsletter: StoreNewsletter,
  popup: StorePopup,
  cookies: StoreCookieBanner,
  alert: StoreAlert,
  avatar: StoreAvatar,
  badge: StoreBadge,
  chip: StoreChip,
  tabs: StoreTabs,
  accordion: StoreAccordion,
  timeline: StoreTimeline,
  progress: StoreProgress,
  pagination: StorePagination,
  snackbar: StoreSnackbar,
  tooltip: StoreTooltip,
  list: StoreList,
  form: StoreForm,
  table: StoreTable,
  rating: StoreRating,
  counter: StoreCounter,
  countdown: StoreCountdown,
  testimonials: StoreTestimonials,
  features: StoreFeatures,
  pricing: StorePricing,
  team: StoreTeam,
  logos: StoreLogos,
}

export function usePageRenderer() {
  function getComponent(type: string): any {
    return componentMap[type] || null
  }

  return { getComponent }
}
