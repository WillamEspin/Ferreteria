export default [
  { heading: 'Ferretería' },
  {
    title: 'Dashboard',
    to: 'index',
    icon: { icon: 'ri-dashboard-line' },
  },
  {
    title: 'Productos',
    icon: { icon: 'ri-shopping-bag-3-line' },
    children: [
      { title: 'Productos', to: 'products' },
      { title: 'Tarjeta', to: 'product-card' },
      { title: 'Diseño', to: 'product-design' },
      { title: 'Categorías', to: 'categories' },
      { title: 'Marcas', to: 'brands' },
      { title: 'Cupones', to: 'coupons' },
      { title: 'Etiquetas', to: 'tags' },
    ],
  },
  {
    title: 'Pedidos',
    to: 'orders',
    icon: { icon: 'ri-shopping-cart-line' },
  },
  {
    title: 'Clientes',
    to: 'customers',
    icon: { icon: 'ri-user-line' },
  },
  {
    title: 'Páginas',
    icon: { icon: 'ri-file-copy-line' },
    children: [],
  },
  {
    title: 'Blog',
    to: 'posts',
    icon: { icon: 'ri-article-line' },
  },
  {
    title: 'Apariencia',
    icon: { icon: 'ri-palette-line' },
    children: [
      { title: 'Encabezado', to: 'settings-header' },
      { title: 'Pie de página', to: 'settings-footer' },
    ],
  },
]
