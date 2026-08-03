import { c as useApi, d as useCart, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useWishlist } from './useWishlist-C2gwdHXJ.mjs';
import { u as useSeo } from './useSeo-DdqqbrXU.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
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

//#region pages/wishlist.vue?vue&type=script&setup=true&lang.ts
var wishlist_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "wishlist",
	__ssrInlineRender: true,
	setup(__props) {
		useApi();
		useCart();
		useWishlist();
		useSeo({ title: "Mis Favoritos" });
		const products = ref([]);
		const loading = ref(true);
		function formatPrice(price) {
			return (price || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 });
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}><div class="flex items-center justify-between mb-8"><h1 class="text-2xl font-bold">Mis Favoritos</h1>`);
			if (unref(products).length) _push(`<button class="text-sm text-orange-600 hover:underline"> Vaciar favoritos </button>`);
			else _push(`<!---->`);
			_push(`</div>`);
			if (unref(loading)) {
				_push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
				ssrRenderList(4, (i) => {
					_push(`<div class="bg-white rounded-lg shadow-sm p-4 animate-pulse"><div class="bg-gray-200 h-48 rounded mb-4"></div><div class="bg-gray-200 h-4 w-3/4 rounded mb-2"></div><div class="bg-gray-200 h-4 w-1/2 rounded mb-4"></div><div class="bg-gray-200 h-6 w-1/3 rounded"></div></div>`);
				});
				_push(`<!--]--></div>`);
			} else if (!unref(products).length) {
				_push(`<div class="text-center py-16"><svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg><p class="text-gray-500">No tienes productos favoritos</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/products",
					class: "text-orange-600 hover:underline mt-2 inline-block"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Explorar productos`);
						else return [createTextVNode("Explorar productos")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else {
				_push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><!--[-->`);
				ssrRenderList(unref(products), (product) => {
					_push(`<div class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group">`);
					_push(ssrRenderComponent(_component_NuxtLink, { to: `/products/${product.slug}` }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<div class="aspect-square bg-gray-100 overflow-hidden"${_scopeId}><img${ssrRenderAttr("src", product.images?.[0]?.url || "https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen")}${ssrRenderAttr("alt", product.name)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"${_scopeId}></div>`);
							else return [createVNode("div", { class: "aspect-square bg-gray-100 overflow-hidden" }, [createVNode("img", {
								src: product.images?.[0]?.url || "https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen",
								alt: product.name,
								class: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
							}, null, 8, ["src", "alt"])])];
						}),
						_: 2
					}, _parent));
					_push(`<div class="p-4"><p class="text-xs text-gray-500 mb-1">${ssrInterpolate(product.brand?.name)}</p>`);
					_push(ssrRenderComponent(_component_NuxtLink, {
						to: `/products/${product.slug}`,
						class: "font-medium text-sm hover:text-orange-600 line-clamp-2"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(product.name)}`);
							else return [createTextVNode(toDisplayString(product.name), 1)];
						}),
						_: 2
					}, _parent));
					_push(`<div class="mt-2 flex items-center space-x-2"><span class="text-lg font-bold text-orange-600">\$${ssrInterpolate(formatPrice(product.sale_price || product.price))}</span></div><div class="mt-3 flex space-x-2"><button class="flex-1 text-sm bg-orange-600 text-white py-2 rounded hover:bg-orange-700 transition-colors">Agregar al carrito</button><button class="text-sm bg-gray-200 text-gray-600 px-3 py-2 rounded hover:bg-red-100 hover:text-red-600 transition-colors">Quitar</button></div></div></div>`);
				});
				_push(`<!--]--></div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region pages/wishlist.vue
var _sfc_setup = wishlist_vue_vue_type_script_setup_true_lang_default.setup;
wishlist_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/wishlist.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var wishlist_default = wishlist_vue_vue_type_script_setup_true_lang_default;

export { wishlist_default as default };
//# sourceMappingURL=wishlist-eKRckfiF.mjs.map
