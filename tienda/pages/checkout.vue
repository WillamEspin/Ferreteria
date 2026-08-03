<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold mb-8">Checkout</h1>

    <div v-if="!cart.items.length" class="text-center py-16">
      <p class="text-gray-500">Tu carrito está vacío</p>
      <NuxtLink to="/products" class="text-orange-600 hover:underline mt-2 inline-block">Ir a productos</NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="md:col-span-2 space-y-6">
        <div class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="font-semibold mb-4">Información de Contacto</h2>
          <div class="grid grid-cols-2 gap-4">
            <input v-model="form.name" type="text" placeholder="Nombre completo" class="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
            <input v-model="form.email" type="email" placeholder="Email" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
            <input v-model="form.phone" type="tel" placeholder="Teléfono" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="font-semibold mb-4">Dirección de Envío</h2>
          <div class="grid grid-cols-2 gap-4">
            <input v-model="form.address" type="text" placeholder="Dirección" class="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
            <input v-model="form.city" type="text" placeholder="Ciudad" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
            <input v-model="form.state" type="text" placeholder="Estado" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
            <input v-model="form.zipcode" type="text" placeholder="Código Postal" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="font-semibold mb-4">Método de Pago</h2>
          <div class="space-y-3">
            <label class="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50" :class="{ 'border-orange-600 bg-orange-50': form.payment === 'card' }">
              <input v-model="form.payment" type="radio" value="card" class="text-orange-600" />
              <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              <span>Tarjeta de crédito/débito</span>
            </label>
            <label class="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50" :class="{ 'border-orange-600 bg-orange-50': form.payment === 'transfer' }">
              <input v-model="form.payment" type="radio" value="transfer" class="text-orange-600" />
              <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M3 10v11h18V10" /></svg>
              <span>Transferencia bancaria</span>
            </label>
            <label class="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50" :class="{ 'border-orange-600 bg-orange-50': form.payment === 'oxxo' }">
              <input v-model="form.payment" type="radio" value="oxxo" class="text-orange-600" />
              <span>Pago en OXXO</span>
            </label>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <button class="flex items-center justify-between w-full" @click="showBilling = !showBilling">
            <h2 class="font-semibold">Facturación</h2>
            <svg class="w-5 h-5 transition-transform" :class="showBilling ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
          </button>
          <div v-if="showBilling" class="mt-4 space-y-4">
            <input v-model="form.rfc" type="text" placeholder="RFC" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
            <input v-model="form.business_name" type="text" placeholder="Razón Social" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
            <select v-model="form.cfdi" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none">
              <option value="" disabled>Uso de CFDI</option>
              <option value="Gastos en general">Gastos en general</option>
              <option value="Compraventa">Compraventa</option>
            </select>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-sm p-6 h-fit">
        <h2 class="font-semibold mb-4">Resumen</h2>
        <div v-for="item in cart.items" :key="item.id" class="flex justify-between text-sm mb-2">
          <span class="truncate mr-2">{{ item.name }} x{{ item.quantity }}</span>
          <span>${{ formatPrice(item.price * item.quantity) }}</span>
        </div>
        <div class="border-t pt-4 mt-4">
          <div class="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span class="text-orange-600">${{ formatPrice(finalTotal) }}</span>
          </div>
          <div v-if="couponApplied" class="flex justify-between text-sm text-green-600 mt-1">
            <span>Descuento ({{ couponCode }})</span>
            <span>-${{ formatPrice(couponDiscount) }}</span>
          </div>
        </div>
        <div class="flex space-x-2 mt-4">
          <input v-model="couponCode" type="text" placeholder="Código de cupón" class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm" :disabled="couponApplied" />
          <button class="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors disabled:opacity-50" :disabled="!couponCode || couponApplied || couponApplying" @click="applyCoupon">
            {{ couponApplying ? '...' : couponApplied ? 'Aplicado' : 'Aplicar' }}
          </button>
        </div>
        <button class="w-full mt-6 bg-orange-600 text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:opacity-50" :disabled="!isFormValid" @click="placeOrder">
          Confirmar Pedido
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const api = useApi()
const cart = useCart()
const { user } = useCustomerAuth()

onMounted(() => {
  cart.fetchServerCart()
})

const form = reactive({
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zipcode: '',
  payment: 'card',
  rfc: '',
  business_name: '',
  cfdi: '',
})

const showBilling = ref(false)

const isFormValid = computed(() => form.name && form.email && form.address && form.city && form.state && form.zipcode)

const couponCode = ref('')
const couponApplied = ref(false)
const couponDiscount = ref(0)
const couponApplying = ref(false)

const finalTotal = computed(() => Math.max(0, cart.totalPrice - couponDiscount.value))

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

async function applyCoupon() {
  if (!couponCode.value) return
  couponApplying.value = true
  try {
    const { data } = await api.get('/coupons/validate', { params: { code: couponCode.value } })
    const coupon = data.data
    if (coupon.type === 'percentage') {
      couponDiscount.value = cart.totalPrice * (coupon.value / 100)
    } else {
      couponDiscount.value = coupon.value
    }
    couponDiscount.value = Math.min(couponDiscount.value, cart.totalPrice)
    couponApplied.value = true
  } catch (err: any) {
    alert(err.response?.data?.message || 'Cupón inválido')
    couponDiscount.value = 0
  } finally {
    couponApplying.value = false
  }
}

async function placeOrder() {
  try {
    const orderData: any = {
      customer_id: user.value?.id || null,
      items: cart.items.map((i: any) => ({ product_id: i.id, quantity: i.quantity })),
      shipping_address: { name: form.name, address: form.address, city: form.city, state: form.state, zipcode: form.zipcode },
      billing_address: { name: form.name, address: form.address, city: form.city, state: form.state, zipcode: form.zipcode },
      payment_method: form.payment,
      shipping_method: 'standard',
    }
    if (form.rfc || form.business_name) {
      orderData.billing_data = {
        rfc: form.rfc,
        business_name: form.business_name,
        cfdi: form.cfdi,
      }
    }
    if (couponApplied.value) {
      orderData.coupon_code = couponCode.value
      orderData.discount = couponDiscount.value
    }
    const { data } = await api.post('/orders', orderData)
    cart.clearCart()
    navigateTo(`/order/${data.data.order_number}`)
  } catch (err: any) {
    alert(err.response?.data?.message || 'Error al procesar el pedido')
  }
}
</script>
