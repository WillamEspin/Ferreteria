import { c as useApi, d as useCart, b as useCustomerAuth, N as NuxtLink } from '../virtual/entry.mjs';
import { defineComponent, reactive, ref, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseEqual, ssrLooseContain, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'nostics';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import 'unhead/utils';
import 'vue-router';
import 'perfect-debounce';
import 'pinia';
import 'fnv1a-64';
import 'object-identity';
import 'axios';

//#region pages/checkout.vue?vue&type=script&setup=true&lang.ts
var checkout_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "checkout",
	__ssrInlineRender: true,
	setup(__props) {
		useApi();
		const cart = useCart();
		useCustomerAuth();
		const form = reactive({
			name: "",
			email: "",
			phone: "",
			address: "",
			city: "",
			state: "",
			zipcode: "",
			payment: "card",
			rfc: "",
			business_name: "",
			cfdi: ""
		});
		const showBilling = ref(false);
		const isFormValid = computed(() => form.name && form.email && form.address && form.city && form.state && form.zipcode);
		const couponCode = ref("");
		const couponApplied = ref(false);
		const couponDiscount = ref(0);
		const couponApplying = ref(false);
		const finalTotal = computed(() => Math.max(0, cart.totalPrice - couponDiscount.value));
		function formatPrice(price) {
			return (price || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 });
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-4xl mx-auto px-4 py-8" }, _attrs))}><h1 class="text-2xl font-bold mb-8">Checkout</h1>`);
			if (!unref(cart).items.length) {
				_push(`<div class="text-center py-16"><p class="text-gray-500">Tu carrito está vacío</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/products",
					class: "text-orange-600 hover:underline mt-2 inline-block"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Ir a productos`);
						else return [createTextVNode("Ir a productos")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else {
				_push(`<div class="grid grid-cols-1 md:grid-cols-3 gap-8"><div class="md:col-span-2 space-y-6"><div class="bg-white rounded-lg shadow-sm p-6"><h2 class="font-semibold mb-4">Información de Contacto</h2><div class="grid grid-cols-2 gap-4"><input${ssrRenderAttr("value", unref(form).name)} type="text" placeholder="Nombre completo" class="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"><input${ssrRenderAttr("value", unref(form).email)} type="email" placeholder="Email" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"><input${ssrRenderAttr("value", unref(form).phone)} type="tel" placeholder="Teléfono" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div></div><div class="bg-white rounded-lg shadow-sm p-6"><h2 class="font-semibold mb-4">Dirección de Envío</h2><div class="grid grid-cols-2 gap-4"><input${ssrRenderAttr("value", unref(form).address)} type="text" placeholder="Dirección" class="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"><input${ssrRenderAttr("value", unref(form).city)} type="text" placeholder="Ciudad" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"><input${ssrRenderAttr("value", unref(form).state)} type="text" placeholder="Estado" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"><input${ssrRenderAttr("value", unref(form).zipcode)} type="text" placeholder="Código Postal" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div></div><div class="bg-white rounded-lg shadow-sm p-6"><h2 class="font-semibold mb-4">Método de Pago</h2><div class="space-y-3"><label class="${ssrRenderClass([{ "border-orange-600 bg-orange-50": unref(form).payment === "card" }, "flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"])}"><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(form).payment, "card")) ? " checked" : ""} type="radio" value="card" class="text-orange-600"><svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg><span>Tarjeta de crédito/débito</span></label><label class="${ssrRenderClass([{ "border-orange-600 bg-orange-50": unref(form).payment === "transfer" }, "flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"])}"><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(form).payment, "transfer")) ? " checked" : ""} type="radio" value="transfer" class="text-orange-600"><svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M3 10v11h18V10"></path></svg><span>Transferencia bancaria</span></label><label class="${ssrRenderClass([{ "border-orange-600 bg-orange-50": unref(form).payment === "oxxo" }, "flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"])}"><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(form).payment, "oxxo")) ? " checked" : ""} type="radio" value="oxxo" class="text-orange-600"><span>Pago en OXXO</span></label></div></div><div class="bg-white rounded-lg shadow-sm p-6"><button class="flex items-center justify-between w-full"><h2 class="font-semibold">Facturación</h2><svg class="${ssrRenderClass([unref(showBilling) ? "rotate-180" : "", "w-5 h-5 transition-transform"])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button>`);
				if (unref(showBilling)) _push(`<div class="mt-4 space-y-4"><input${ssrRenderAttr("value", unref(form).rfc)} type="text" placeholder="RFC" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"><input${ssrRenderAttr("value", unref(form).business_name)} type="text" placeholder="Razón Social" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"><select class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"><option value="" disabled${ssrIncludeBooleanAttr(Array.isArray(unref(form).cfdi) ? ssrLooseContain(unref(form).cfdi, "") : ssrLooseEqual(unref(form).cfdi, "")) ? " selected" : ""}>Uso de CFDI</option><option value="Gastos en general"${ssrIncludeBooleanAttr(Array.isArray(unref(form).cfdi) ? ssrLooseContain(unref(form).cfdi, "Gastos en general") : ssrLooseEqual(unref(form).cfdi, "Gastos en general")) ? " selected" : ""}>Gastos en general</option><option value="Compraventa"${ssrIncludeBooleanAttr(Array.isArray(unref(form).cfdi) ? ssrLooseContain(unref(form).cfdi, "Compraventa") : ssrLooseEqual(unref(form).cfdi, "Compraventa")) ? " selected" : ""}>Compraventa</option></select></div>`);
				else _push(`<!---->`);
				_push(`</div></div><div class="bg-white rounded-lg shadow-sm p-6 h-fit"><h2 class="font-semibold mb-4">Resumen</h2><!--[-->`);
				ssrRenderList(unref(cart).items, (item) => {
					_push(`<div class="flex justify-between text-sm mb-2"><span class="truncate mr-2">${ssrInterpolate(item.name)} x${ssrInterpolate(item.quantity)}</span><span>\$${ssrInterpolate(formatPrice(item.price * item.quantity))}</span></div>`);
				});
				_push(`<!--]--><div class="border-t pt-4 mt-4"><div class="flex justify-between font-bold text-lg"><span>Total</span><span class="text-orange-600">\$${ssrInterpolate(formatPrice(unref(finalTotal)))}</span></div>`);
				if (unref(couponApplied)) _push(`<div class="flex justify-between text-sm text-green-600 mt-1"><span>Descuento (${ssrInterpolate(unref(couponCode))})</span><span>-\$${ssrInterpolate(formatPrice(unref(couponDiscount)))}</span></div>`);
				else _push(`<!---->`);
				_push(`</div><div class="flex space-x-2 mt-4"><input${ssrRenderAttr("value", unref(couponCode))} type="text" placeholder="Código de cupón" class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"${ssrIncludeBooleanAttr(unref(couponApplied)) ? " disabled" : ""}><button class="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors disabled:opacity-50"${ssrIncludeBooleanAttr(!unref(couponCode) || unref(couponApplied) || unref(couponApplying)) ? " disabled" : ""}>${ssrInterpolate(unref(couponApplying) ? "..." : unref(couponApplied) ? "Aplicado" : "Aplicar")}</button></div><button class="w-full mt-6 bg-orange-600 text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:opacity-50"${ssrIncludeBooleanAttr(!unref(isFormValid)) ? " disabled" : ""}> Confirmar Pedido </button></div></div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region pages/checkout.vue
var _sfc_setup = checkout_vue_vue_type_script_setup_true_lang_default.setup;
checkout_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/checkout.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var checkout_default = checkout_vue_vue_type_script_setup_true_lang_default;

export { checkout_default as default };
//# sourceMappingURL=checkout-BUCyiq83.mjs.map
