import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface CartItem {
  id: number
  name: string
  sku: string
  price: number
  image: string
  quantity: number
}

const STORAGE_KEY = 'cart-items-persisted'

function getStoredItems(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as CartItem[]
  } catch {
    return []
  }
}

function setStoredItems(items: CartItem[]) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch { /* ignore */ }
}

export const useCart = defineStore('cart', () => {
  const api = useApi()
  const { isLoggedIn } = useCustomerAuth()

  const items = ref<CartItem[]>([])
  
  // Hydrate from localStorage when store is created (client-side only)
  if (typeof window !== 'undefined') {
    const stored = getStoredItems()
    if (stored && stored.length > 0) {
      items.value = [...stored]
    }
  }

  const totalItems = computed(() => items.value.reduce((sum: number, i: CartItem) => sum + i.quantity, 0))
  const totalPrice = computed(() => items.value.reduce((sum: number, i: CartItem) => sum + i.price * i.quantity, 0))

  async function syncWithServer() {
    if (!isLoggedIn.value) return
    try {
      const res = await api.get('/customer/cart')
      const serverItems = res.data?.data || []
      if (serverItems.length > 0) {
        items.value = serverItems.map((row: any) => ({
          id: row.product?.id,
          name: row.product?.name,
          sku: row.product?.sku,
          price: parseFloat(String(row.product?.sale_price || row.product?.price || 0)),
          image: row.product?.images?.[0]?.url || (row.product?.image ? String(row.product.image) : ''),
          quantity: row.quantity,
        }))
      }
    } catch {
      // keep local items as fallback
    }
  }

  function hydrate() {
    if (items.value.length === 0 && typeof window !== 'undefined') {
      const stored = getStoredItems()
      if (stored && stored.length > 0) {
        items.value = [...stored]
      }
    }
  }

  function persistLocal() {
    setStoredItems([...items.value])
  }

  async function fetchServerCart() {
    hydrate() // always ensure local state first
    await syncWithServer()
  }

  function addItem(product: any, quantity = 1) {
    hydrate()

    const existingIndex = items.value.findIndex((i: CartItem) => i.id === product.id)

    const newItem: CartItem = {
      id: product.id || product.product_id,
      name: product.name || 'Producto',
      sku: product.sku || '',
      price: parseFloat(String(product.sale_price || product.price || 0)),
      image: product.images?.[0]?.url || (product.image ? String(product.image) : ''),
      quantity: quantity,
    }

    if (existingIndex !== -1) {
      items.value = items.value.map((item, index) => {
        if (index === existingIndex) {
          return { ...item, quantity: item.quantity + quantity }
        }
        return item
      })
    } else {
      items.value.push(newItem)
    }

    // persist to localStorage immediately
    persistLocal()

    console.log('[cart] Item added:', product.id, 'items now:', items.value.length)

    // Sync with server if logged in (get the already-updated quantity from the array)
    if (isLoggedIn.value) {
      const itemRef = items.value.find(i => i.id === product.id)
      api.post('/customer/cart', { product_id: product.id, quantity: itemRef?.quantity || quantity }).catch((err: any) => {
        console.error('[cart] Server sync failed:', err)
      })
    }
  }

  function removeItem(productId: number) {
    items.value = items.value.filter((i: CartItem) => i.id !== productId)
    persistLocal()

    if (isLoggedIn.value) {
      api.delete(`/customer/cart/${productId}`).catch(() => { /* ignore */ })
    }
  }

  function updateQuantity(productId: number, quantity: number) {
    const index = items.value.findIndex((i: CartItem) => i.id === productId)
    if (index !== -1) {
      items.value[index] = { ...items.value[index], quantity: Math.max(1, quantity) }

      // persist to localStorage immediately
      persistLocal()

      if (isLoggedIn.value) {
        api.put(`/customer/cart/${productId}`, { quantity: items.value[index].quantity }).catch(() => { /* ignore */ })
      }
    }
  }

  function clearCart() {
    items.value = []
    persistLocal()

    if (isLoggedIn.value) {
      api.delete('/customer/cart').catch(() => { /* ignore */ })
    }
  }

  function syncToServer() {
    if (!isLoggedIn.value) return
    try {
      api.put('/customer/cart/sync', { items: items.value.map((i: CartItem) => ({ product_id: i.id, quantity: i.quantity })) }).catch(() => { /* ignore */ })
    } catch {
      // ignore
    }
  }

  return {
    items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    fetchServerCart,
    syncToServer,
    persistLocal,
  }
})
