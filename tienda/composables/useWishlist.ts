import { useLocalStorage } from '@vueuse/core'
import { useApi } from './useApi'

export function useWishlist() {
  const api = useApi()
  const { isLoggedIn } = useCustomerAuth()

  const ids = useLocalStorage<number[]>('wishlist-ids', [], {
    initOnMounted: true,
    serializer: {
      read: (v) => (v ? JSON.parse(v) : []),
      write: (v) => JSON.stringify(v),
    },
  })

  function isWishlisted(id: number) {
    return ids.value.includes(id)
  }

  async function fetchServer() {
    if (!isLoggedIn.value) return
    try {
      const res = await api.get('/customer/wishlist')
      const products = res.data?.data || []
      ids.value = products.map((p: any) => p.id).filter(Boolean)
    } catch {
      // keep local
    }
  }

  async function toggle(product: { id?: number } | null) {
    if (!product?.id) return
    if (isWishlisted(product.id)) {
      ids.value = ids.value.filter((i) => i !== product.id)
      if (isLoggedIn.value) {
        try { await api.delete(`/customer/wishlist/${product.id}`) } catch { /* ignore */ }
      }
    } else {
      ids.value = [...ids.value, product.id]
      if (isLoggedIn.value) {
        try { await api.post(`/customer/wishlist/${product.id}`) } catch { /* ignore */ }
      }
    }
  }

  return { ids, isWishlisted, toggle, fetchServer }
}
