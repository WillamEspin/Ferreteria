import { d as useCart, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useSeo } from './useSeo-DdqqbrXU.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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

//#region pages/cart.vue?vue&type=script&setup=true&lang.ts
var cart_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "cart",
	__ssrInlineRender: true,
	setup(__props) {
		useSeo({ title: "Carrito de Compras" });
		const cart = useCart();
		function formatPrice(price) {
			return (price || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 });
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-4xl mx-auto px-4 py-8" }, _attrs))}><h1 class="text-2xl font-bold mb-8">Carrito de Compras</h1>`);
			if (unref(cart).items.length) {
				_push(`<div class="space-y-4"><!--[-->`);
				ssrRenderList(unref(cart).items, (item) => {
					_push(`<div class="bg-white rounded-lg shadow-sm p-4 flex items-center gap-4"><img${ssrRenderAttr("src", item.image || "https://placehold.co/80x80/e0e0e0/666?text=N/A")}${ssrRenderAttr("alt", item.name)} class="w-20 h-20 object-cover rounded"><div class="flex-1 min-w-0"><h3 class="font-medium text-sm truncate">${ssrInterpolate(item.name)}</h3><p class="text-xs text-gray-500">SKU: ${ssrInterpolate(item.sku)}</p><p class="text-sm font-bold text-orange-600 mt-1">\$${ssrInterpolate(formatPrice(item.price))}</p></div><div class="flex items-center border border-gray-300 rounded"><button class="px-2 py-1 hover:bg-gray-100 text-sm">-</button><span class="px-3 py-1 text-sm border-x border-gray-300">${ssrInterpolate(item.quantity)}</span><button class="px-2 py-1 hover:bg-gray-100 text-sm">+</button></div><p class="text-sm font-bold w-24 text-right">\$${ssrInterpolate(formatPrice(item.price * item.quantity))}</p><button class="text-gray-400 hover:text-red-500"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div>`);
				});
				_push(`<!--]--><div class="bg-white rounded-lg shadow-sm p-6"><div class="flex justify-between text-lg font-bold"><span>Total</span><span class="text-orange-600">\$${ssrInterpolate(formatPrice(unref(cart).totalPrice))}</span></div>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/checkout",
					class: "block w-full mt-4 bg-orange-600 text-white text-center py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Proceder al pago `);
						else return [createTextVNode(" Proceder al pago ")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div>`);
			} else {
				_push(`<div class="text-center py-16"><svg class="w-20 h-20 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"></path></svg><p class="text-gray-500 text-lg mb-4">Tu carrito está vacío</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/products",
					class: "inline-block bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Ver productos`);
						else return [createTextVNode("Ver productos")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region pages/cart.vue
var _sfc_setup = cart_vue_vue_type_script_setup_true_lang_default.setup;
cart_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cart.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var cart_default = cart_vue_vue_type_script_setup_true_lang_default;

export { cart_default as default };
//# sourceMappingURL=cart-DfkzQzF0.mjs.map
