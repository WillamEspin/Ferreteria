// ============================================================
// Shared Types for Ferretería E-Commerce Platform
// ============================================================

// --- Product Types ---
export interface Product {
  id: number
  sku: string
  internal_code?: string
  barcode?: string
  name: string
  slug: string
  brand?: Brand
  category?: Category
  description_short?: string
  description_long?: string
  specs?: Record<string, string>
  weight?: number
  volume?: number
  color?: string
  material?: string
  voltage?: string
  power?: string
  capacity?: string
  price: number
  sale_price?: number
  distributor_price?: number
  cost_price?: number
  stock: number
  min_stock?: number
  max_stock?: number
  is_featured: boolean
  status: 'draft' | 'published' | 'archived'
  warranty?: string
  images: Media[]
  variants?: ProductVariant[]
  tags?: Tag[]
  meta_title?: string
  meta_description?: string
  created_at: string
  updated_at: string
}

export interface ProductVariant {
  id: number
  product_id: number
  sku: string
  name?: string
  price?: number
  sale_price?: number
  stock: number
  weight?: number
  color?: string
  size?: string
  attributes?: Record<string, string>
  is_active: boolean
}

// --- Catalog Types ---
export interface Category {
  id: number
  name: string
  slug: string
  description?: string
  parent_id?: number
  icon?: string
  image?: string
  is_active: boolean
  show_in_menu: boolean
  sort_order: number
  children?: Category[]
  products_count?: number
}

export interface Brand {
  id: number
  name: string
  slug: string
  description?: string
  logo?: string
  website?: string
  is_active: boolean
  products_count?: number
}

// --- Page Builder Types ---
export interface Page {
  id: number
  title: string
  slug: string
  description?: string
  components: PageComponent[]
  is_home: boolean
  is_active: boolean
  is_template: boolean
  meta_title?: string
  meta_description?: string
  meta_keywords?: string
  sort_order: number
}

export interface PageComponent {
  id: string
  type: string
  config: Record<string, any>
  children?: PageComponent[]
}

// --- Commerce Types ---
export interface Order {
  id: number
  order_number: string
  customer?: Customer
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  subtotal: number
  tax: number
  discount: number
  shipping_cost: number
  total: number
  payment_method: string
  payment_status: string
  shipping_method: string
  shipping_address: Address
  billing_address: Address
  coupon_code?: string
  notes?: string
  items: OrderItem[]
  created_at: string
}

export interface OrderItem {
  id: number
  product_id: number
  product_name: string
  sku: string
  quantity: number
  price: number
  total: number
  tax: number
  discount: number
}

export interface Customer {
  id: number
  name: string
  email: string
  phone?: string
  whatsapp?: string
  document_type?: string
  document_number?: string
  address?: Address
  city?: string
  state?: string
  zipcode?: string
  country: string
  is_active: boolean
}

export interface Address {
  name?: string
  address: string
  city: string
  state: string
  zipcode: string
  country?: string
}

// --- Admin System User ---
export interface User {
  id: number
  name: string
  last_name?: string | null
  email: string
  phone?: string
  address?: string | null
  avatar?: string | null
  is_active: boolean
  last_login_at?: string | null
  roles?: string[]
  role?: string
  created_at?: string
  updated_at?: string
}

// --- Media Types ---
export interface Media {
  id: number
  collection: string
  filename: string
  original_filename: string
  mime_type: string
  size: number
  url: string
  alt?: string
  sort_order: number
}

// --- Utility Types ---
export interface Tag {
  id: number
  name: string
  slug: string
  type: string
}

export interface Coupon {
  id: number
  code: string
  type: 'percentage' | 'fixed'
  value: number
  min_order_amount?: number
  max_discount?: number
  usage_limit?: number
  used_count: number
  starts_at?: string
  expires_at?: string
  is_active: boolean
}

// --- API Response Types ---
export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

export interface PaginatedResponse<T> {
  success: boolean
  message: string
  data: T[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
    from: number
    to: number
  }
}

// --- Component Library Types ---
export interface ComponentDefinition {
  type: string
  label: string
  icon: string
  group: string
  defaultConfig: Record<string, any>
}
