export interface ComponentConfig {
  id: string
  type: string
  config: Record<string, any>
  children?: ComponentConfig[]
}

export interface BuilderComponentDef {
  type: string
  label: string
  icon: string
}

export interface BuilderComponentGroup {
  name: string
  components: BuilderComponentDef[]
}

export const componentGroups: BuilderComponentGroup[] = [
  {
    name: 'General',
    components: [
      { type: 'text', label: 'Texto', icon: 'ri-text' },
      { type: 'image', label: 'Imagen', icon: 'ri-image-line' },
      { type: 'video', label: 'Video', icon: 'ri-video-line' },
      { type: 'button', label: 'Botón', icon: 'ri-cursor-fill' },
      { type: 'html', label: 'HTML', icon: 'ri-code-s-slash-line' },
      { type: 'separator', label: 'Separador', icon: 'ri-subtract-line' },
      { type: 'spacer', label: 'Espaciador', icon: 'ri-expand-vertical-s-line' },
      { type: 'gallery', label: 'Galería', icon: 'ri-image-2-line' },
      { type: 'slider', label: 'Slider', icon: 'ri-slideshow-line' },
      { type: 'carousel', label: 'Carrusel', icon: 'ri-gallery-line' },
      { type: 'banner', label: 'Banner', icon: 'ri-megaphone-line' },
    ],
  },
  {
    name: 'Tienda',
    components: [
      { type: 'products', label: 'Productos', icon: 'ri-box-3-line' },
      { type: 'categories', label: 'Categorías', icon: 'ri-shapes-line' },
      { type: 'brands', label: 'Marcas', icon: 'ri-price-tag-3-line' },
      { type: 'promotions', label: 'Promociones', icon: 'ri-discount-percent-line' },
      { type: 'search', label: 'Búsqueda', icon: 'ri-search-line' },
      { type: 'cart', label: 'Carrito', icon: 'ri-shopping-cart-line' },
    ],
  },
  {
    name: 'Datos',
    components: [
      { type: 'table', label: 'Tabla', icon: 'ri-table-2' },
      { type: 'progress', label: 'Progreso', icon: 'ri-progress-1-line' },
      { type: 'counter', label: 'Contador', icon: 'ri-bar-chart-line' },
      { type: 'countdown', label: 'Cuenta regresiva', icon: 'ri-timer-line' },
      { type: 'rating', label: 'Calificación', icon: 'ri-star-line' },
      { type: 'pagination', label: 'Paginación', icon: 'ri-more-2-line' },
    ],
  },
  {
    name: 'UI Componentes',
    components: [
      { type: 'alert', label: 'Alerta', icon: 'ri-alert-line' },
      { type: 'avatar', label: 'Avatar', icon: 'ri-account-circle-2-line' },
      { type: 'badge', label: 'Insignia', icon: 'ri-award-line' },
      { type: 'chip', label: 'Etiqueta', icon: 'ri-price-tag-3-line' },
      { type: 'tabs', label: 'Pestañas', icon: 'ri-layout-2-line' },
      { type: 'accordion', label: 'Acordeón', icon: 'ri-list-unordered' },
      { type: 'timeline', label: 'Línea de tiempo', icon: 'ri-route-line' },
      { type: 'snackbar', label: 'Notificación', icon: 'ri-chat-2-line' },
      { type: 'tooltip', label: 'Tooltip', icon: 'ri-chat-1-line' },
      { type: 'list', label: 'Lista', icon: 'ri-list-unordered' },
    ],
  },
  {
    name: 'Blog',
    components: [
      { type: 'news', label: 'Noticias', icon: 'ri-newspaper-line' },
    ],
  },
  {
    name: 'Comercial',
    components: [
      { type: 'form', label: 'Formulario', icon: 'ri-file-edit-line' },
      { type: 'features', label: 'Características', icon: 'ri-sparkling-line' },
      { type: 'pricing', label: 'Precios', icon: 'ri-money-cny-circle-line' },
      { type: 'testimonials', label: 'Testimonios', icon: 'ri-feedback-line' },
      { type: 'team', label: 'Equipo', icon: 'ri-group-line' },
      { type: 'logos', label: 'Logos', icon: 'ri-building-line' },
    ],
  },
  {
    name: 'Contacto',
    components: [
      { type: 'contact_form', label: 'Formulario contacto', icon: 'ri-input-field' },
      { type: 'google_maps', label: 'Mapa', icon: 'ri-map-pin-line' },
      { type: 'whatsapp', label: 'WhatsApp', icon: 'ri-whatsapp-line' },
      { type: 'social', label: 'Redes Sociales', icon: 'ri-share-line' },
    ],
  },
  {
    name: 'Utilidades',
    components: [
      { type: 'popup', label: 'Popup', icon: 'ri-window-2-line' },
      { type: 'newsletter', label: 'Newsletter', icon: 'ri-mail-send-line' },
      { type: 'cookies', label: 'Cookies', icon: 'ri-cake-line' },
      { type: 'breadcrumb', label: 'Breadcrumb', icon: 'ri-link' },
    ],
  },
]

export function getComponentLabel(type: string): string {
  for (const group of componentGroups) {
    const comp = group.components.find(c => c.type === type)
    if (comp)
      return comp.label
  }

  return type
}

export function toPascalCase(type: string): string {
  return type.split('_').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('')
}

interface BuilderComponentModule {
  default: any
}

const configModules = import.meta.glob('~/components/page-builder/config/*.vue', { eager: true }) as Record<string, BuilderComponentModule>
const previewModules = import.meta.glob('~/components/page-builder/preview/*.vue', { eager: true }) as Record<string, BuilderComponentModule>

function buildRegistry(modules: Record<string, BuilderComponentModule>, prefix: string): Record<string, any> {
  return Object.fromEntries(
    Object.entries(modules).map(([path, mod]) => {
      const name = path.split('/').pop()!.replace(prefix, '').replace('.vue', '')

      return [name, mod.default]
    }),
  )
}

const configRegistry = buildRegistry(configModules, 'BuilderConfig')
const previewRegistry = buildRegistry(previewModules, 'BuilderPreview')

export function getConfigComponent(type: string): any {
  return configRegistry[toPascalCase(type)] || null
}

export function getPreviewComponent(type: string): any {
  return previewRegistry[toPascalCase(type)] || null
}

export function usePageBuilder() {
  function createComponent(type: string): ComponentConfig {
    return {
      id: `${type}-${Date.now()}`,
      type,
      config: getDefaultConfig(type),
    }
  }

  function getDefaultConfig(type: string): Record<string, any> {
    const defaults: Record<string, Record<string, any>> = {
      header: { logo: '', menu_items: [], sticky: true },
      menu: { items: [], orientation: 'horizontal' },
      banner: { image: '', title: '', subtitle: '', link: '' },
      slider: { slides: [], autoplay: true, interval: 5000 },
      products: { title: 'Productos', layout: 'grid', limit: 12, type: 'featured' },
      categories: { title: 'Categorías', layout: 'grid' },
      brands: { title: 'Marcas', layout: 'carousel' },
      promotions: { title: 'Ofertas', limit: 4 },
      news: { title: 'Noticias', limit: 3 },
      footer: { columns: 4, social: true, copyright: '' },
      text: { content: '', alignment: 'left' },
      image: { src: '', alt: '', width: '100%' },
      video: { url: '', autoplay: false },
      button: {
        text: 'Click aquí',
        link: '',
        action: 'link',
        variant: 'primary',
        size: 'medium',
        icon: '',
        block: false,
      },
      html: { content: '' },
      separator: { height: 1, color: '#e0e0e0' },
      spacer: { height: 20 },
      gallery: { images: [], columns: 3 },
      carousel: { items: [], source: 'on-sale', limit: 8, autoplay: true },
      contact_form: { title: 'Contacto', fields: ['name', 'email', 'message'] },
      google_maps: { address: '', zoom: 15, title: '', height: 400, show_actions: true },
      whatsapp: { number: '', message: 'Hola!' },
      social: { networks: ['facebook', 'instagram', 'twitter'] },
      newsletter: { title: 'Newsletter', placeholder: 'Tu email' },
      popup: { title: '', content: '', delay: 3000 },
      cookies: { message: 'Este sitio usa cookies', accept_text: 'Aceptar' },
      search: { placeholder: 'Buscar productos...' },
      cart: { title: 'Carrito', show_count: true },
      breadcrumb: { home_text: 'Inicio' },
      alert: {
        title: '',
        message: 'Mensaje de alerta',
        type: 'info',
        dismissible: false,
      },
      avatar: { src: '', alt: '', initials: 'AD', size: 56, shape: 'circle' },
      badge: { text: 'Nuevo', color: 'error', content: 'Contenido del elemento', position: 'top-right' },
      chip: { text: 'Etiqueta', color: 'primary', icon: 'price-tag', closable: false },
      tabs: {
        tabs: [
          { label: 'Pestaña 1', content: 'Contenido de la pestaña 1' },
          { label: 'Pestaña 2', content: 'Contenido de la pestaña 2' },
        ],
        alignment: 'start',
      },
      accordion: {
        items: [
          { title: 'Pregunta 1', content: 'Respuesta 1' },
          { title: 'Pregunta 2', content: 'Respuesta 2' },
        ],
        multiple: false,
      },
      timeline: {
        items: [
          { title: 'Evento 1', content: 'Descripción del evento 1', icon: 'check' },
          { title: 'Evento 2', content: 'Descripción del evento 2', icon: 'check' },
        ],
        alignment: 'start',
      },
      progress: { value: 70, label: 'Progreso', color: 'primary', type: 'linear' },
      pagination: { total: 40, current: 1, page_size: 10, size: 'default' },
      snackbar: {
        message: 'Notificación importante',
        color: 'primary',
        position: 'bottom',
        duration: 4000,
        action_text: 'Cerrar',
      },
      tooltip: { text: 'Pasa el cursor', content: 'Contenido del tooltip', position: 'top' },
      list: {
        items: [
          { text: 'Elemento 1', icon: 'check' },
          { text: 'Elemento 2', icon: 'check' },
        ],
        ordered: false,
        dense: false,
        divided: false,
      },
      form: {
        title: 'Formulario',
        fields: [
          { type: 'text', label: 'Nombre', name: 'name', required: true, placeholder: 'Tu nombre', options: [] },
          { type: 'email', label: 'Email', name: 'email', required: true, placeholder: 'tucorreo@mail.com', options: [] },
          { type: 'textarea', label: 'Mensaje', name: 'message', required: true, placeholder: 'Escribe tu mensaje', options: [] },
        ],
        submit_text: 'Enviar',
        submit_action: 'email',
        email_recipient: '',
        success_message: 'Gracias por tu mensaje',
      },
      table: {
        title: 'Tabla de ejemplo',
        columns: [
          { label: 'Columna 1' },
          { label: 'Columna 2' },
          { label: 'Columna 3' },
        ],
        rows: [
          ['Celda 1', 'Celda 2', 'Celda 3'],
          ['Celda 1', 'Celda 2', 'Celda 3'],
        ],
        striped: false,
        hover: false,
        dense: false,
        bordered: false,
      },
      rating: { value: 4, max: 5, size: 'medium', color: 'amber', readonly: true },
      counter: { start: 0, end: 1000, duration: 2000, suffix: '+', prefix: '', label: 'Clientes felices' },
      countdown: {
        title: 'La oferta termina en',
        target_date: '2026-12-31T23:59:59',
        show_days: true,
        show_hours: true,
        show_minutes: true,
        show_seconds: true,
      },
      testimonials: {
        items: [
          { name: 'Cliente Uno', role: 'Comprador', quote: 'Excelente calidad y servicio', avatar: '', rating: 5 },
          { name: 'Cliente DOS', role: 'Constructor', quote: 'Los mejores precios del mercado', avatar: '', rating: 5 },
        ],
        layout: 'grid',
        columns: 2,
        autoplay: false,
      },
      features: {
        items: [
          { icon: 'shield', title: 'Calidad garantizada', description: 'Productos de las mejores marcas' },
          { icon: 'truck', title: 'Envío rápido', description: 'Entrega en 24 horas' },
          { icon: 'wrench', title: 'Asesoría', description: 'Te ayudamos a elegir' },
        ],
        columns: 3,
      },
      pricing: {
        currency: '$',
        plans: [
          { name: 'Básico', price: '99', period: 'mes', features: ['Feature 1', 'Feature 2'], highlighted: false, button_text: 'Elegir' },
          { name: 'Pro', price: '199', period: 'mes', features: ['Feature 1', 'Feature 2', 'Feature 3'], highlighted: true, button_text: 'Elegir' },
        ],
      },
      team: {
        members: [
          { name: 'Miembro Uno', role: 'Director', avatar: '', twitter: '', linkedin: '', facebook: '', instagram: '' },
          { name: 'Miembro DOS', role: 'Gerente', avatar: '', twitter: '', linkedin: '', facebook: '', instagram: '' },
        ],
        columns: 2,
      },
      logos: {
        items: [
          { name: 'Marca Uno', url: '' },
          { name: 'Marca DOS', url: '' },
          { name: 'Marca Tres', url: '' },
        ],
        columns: 3,
      },
    }

    return defaults[type] || {}
  }

  return { createComponent, getDefaultConfig }
}
