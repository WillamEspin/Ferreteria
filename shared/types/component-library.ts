import type { ComponentDefinition } from './index'

export const COMPONENT_LIBRARY: ComponentDefinition[] = [
  // General
  { type: 'text', label: 'Texto', icon: 'mdi-format-text', group: 'General', defaultConfig: { content: '', alignment: 'left' } },
  { type: 'image', label: 'Imagen', icon: 'mdi-image', group: 'General', defaultConfig: { src: '', alt: '', width: '100%' } },
  { type: 'video', label: 'Video', icon: 'mdi-video', group: 'General', defaultConfig: { url: '', autoplay: false } },
  { type: 'button', label: 'Botón', icon: 'mdi-button-cursor', group: 'General', defaultConfig: { text: 'Click aquí', link: '', variant: 'primary' } },
  { type: 'html', label: 'HTML', icon: 'mdi-code-tags', group: 'General', defaultConfig: { content: '' } },
  { type: 'separator', label: 'Separador', icon: 'mdi-minus', group: 'General', defaultConfig: { height: 1, color: '#e0e0e0' } },
  { type: 'spacer', label: 'Espaciador', icon: 'mdi-arrow-expand-vertical', group: 'General', defaultConfig: { height: 20 } },
  { type: 'gallery', label: 'Galería', icon: 'mdi-image-multiple', group: 'General', defaultConfig: { images: [], columns: 3 } },
  { type: 'slider', label: 'Slider', icon: 'mdi-image-auto-adjust', group: 'General', defaultConfig: { slides: [], autoplay: true, interval: 5000 } },
  { type: 'carousel', label: 'Carrusel', icon: 'mdi-view-carousel', group: 'General', defaultConfig: { items: [], autoplay: true } },
  { type: 'banner', label: 'Banner', icon: 'mdi-bullhorn', group: 'General', defaultConfig: { image: '', title: '', subtitle: '', link: '' } },

  // Store
  { type: 'products', label: 'Productos', icon: 'mdi-package', group: 'Tienda', defaultConfig: { title: 'Productos', layout: 'grid', limit: 12, type: 'featured' } },
  { type: 'categories', label: 'Categorías', icon: 'mdi-shape', group: 'Tienda', defaultConfig: { title: 'Categorías', layout: 'grid' } },
  { type: 'brands', label: 'Marcas', icon: 'mdi-tag', group: 'Tienda', defaultConfig: { title: 'Marcas', layout: 'carousel' } },
  { type: 'promotions', label: 'Promociones', icon: 'mdi-sale', group: 'Tienda', defaultConfig: { items: [], layout: 'grid' } },
  { type: 'search', label: 'Búsqueda', icon: 'mdi-magnify', group: 'Tienda', defaultConfig: { placeholder: 'Buscar productos...' } },

  // Blog
  { type: 'news', label: 'Noticias', icon: 'mdi-newspaper', group: 'Blog', defaultConfig: { title: 'Noticias', limit: 6 } },

  // Contact
  { type: 'contact_form', label: 'Formulario', icon: 'mdi-form-textbox', group: 'Contacto', defaultConfig: { title: 'Contacto', fields: ['name', 'email', 'message'] } },
  { type: 'google_maps', label: 'Mapa', icon: 'mdi-map', group: 'Contacto', defaultConfig: { address: '', zoom: 15 } },
  { type: 'whatsapp', label: 'WhatsApp', icon: 'mdi-whatsapp', group: 'Contacto', defaultConfig: { number: '', message: 'Hola!' } },
  { type: 'social', label: 'Redes Sociales', icon: 'mdi-share-variant', group: 'Contacto', defaultConfig: { networks: ['facebook', 'instagram', 'twitter'] } },

  // Utilities
  { type: 'popup', label: 'Popup', icon: 'mdi-window-popup', group: 'Utilidades', defaultConfig: { title: '', content: '', delay: 3000 } },
  { type: 'newsletter', label: 'Newsletter', icon: 'mdi-email-newsletter', group: 'Utilidades', defaultConfig: { title: 'Newsletter', placeholder: 'Tu email' } },
  { type: 'cookies', label: 'Cookies', icon: 'mdi-cookie', group: 'Utilidades', defaultConfig: { message: 'Este sitio usa cookies', accept_text: 'Aceptar' } },
  { type: 'breadcrumb', label: 'Breadcrumb', icon: 'mdi-link-variant', group: 'Utilidades', defaultConfig: { home_text: 'Inicio' } },
]
