import { u as useRoute, c as useApi, d as useCart, e as useRuntimeConfig, f as useHead$1, b as useCustomerAuth, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useWishlist } from './useWishlist-C2gwdHXJ.mjs';
import { S as StoreBreadcrumb_default } from './StoreBreadcrumb--EotOvK3.mjs';
import { u as useSeo } from './useSeo-DdqqbrXU.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

//#region pages/products/[slug].vue?vue&type=script&setup=true&lang.ts
var _slug__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[slug]",
	__ssrInlineRender: true,
	setup(__props) {
		useRoute();
		useApi();
		useCart();
		const wishlist = useWishlist();
		function isWishlisted(id) {
			return wishlist.isWishlisted(id);
		}
		const product = ref(null);
		const related = ref([]);
		const loading = ref(true);
		const quantity = ref(1);
		const selectedImage = ref(0);
		const design = ref({});
		const defaultSections = [
			"gallery",
			"info",
			"buy_box",
			"specs",
			"attributes",
			"description",
			"related",
			"reviews"
		];
		const activeSections = computed(() => {
			const saved = design.value?.sections;
			if (!Array.isArray(saved) || !saved.length) return [...defaultSections];
			return saved.filter((s) => s.enabled !== false).map((s) => s.key).filter((key) => defaultSections.includes(key));
		});
		function sectionEnabled(key) {
			return activeSections.value.includes(key);
		}
		const breadcrumbs = computed(() => [{
			text: "Productos",
			to: "/products"
		}, { text: product.value?.name || "" }]);
		const schemaOrg = computed(() => ({
			"@context": "https://schema.org/",
			"@type": "Product",
			name: product.value?.name,
			description: product.value?.description_short,
			image: product.value?.images?.[0]?.url,
			sku: product.value?.sku,
			brand: {
				"@type": "Brand",
				name: product.value?.brand?.name
			},
			offers: {
				"@type": "Offer",
				price: product.value?.sale_price || product.value?.price,
				priceCurrency: "MXN",
				availability: product.value?.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
			}
		}));
		useSeo({
			title: product.value?.name || "Producto",
			description: product.value?.description_short?.substring(0, 160),
			image: product.value?.images?.[0]?.url,
			url: product.value ? `${useRuntimeConfig().public.siteUrl || "http://localhost:3001"}/products/${product.value.slug}` : void 0
		});
		useHead$1({ script: computed(() => [{
			type: "application/ld+json",
			children: JSON.stringify(schemaOrg.value)
		}]) });
		const { isLoggedIn } = useCustomerAuth();
		const reviews = ref([]);
		const newRating = ref(0);
		const newComment = ref("");
		const submittingReview = ref(false);
		const reviewSubmitted = ref(false);
		const averageRating = computed(() => {
			if (!reviews.value.length) return 0;
			return reviews.value.reduce((sum, r) => sum + r.rating, 0) / reviews.value.length;
		});
		const hasReviewed = computed(() => {
			return reviews.value.some((r) => r.customer_id);
		});
		const mainImage = computed(() => {
			if (product.value?.images?.length) return product.value.images[selectedImage.value]?.url;
			return "https://placehold.co/600x600/e0e0e0/666?text=Sin+imagen";
		});
		function formatPrice(price) {
			return (price || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 });
		}
		function formatDate(date) {
			if (!date) return "";
			return new Date(date).toLocaleDateString("es-MX", {
				year: "numeric",
				month: "long",
				day: "numeric"
			});
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreBreadcrumb = StoreBreadcrumb_default;
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}>`);
			_push(ssrRenderComponent(_component_StoreBreadcrumb, { config: {
				home_text: "Inicio",
				items: unref(breadcrumbs)
			} }, null, _parent));
			if (unref(loading)) _push(`<div class="animate-pulse"><div class="grid grid-cols-1 md:grid-cols-2 gap-8"><div class="bg-gray-200 aspect-square rounded-lg"></div><div class="space-y-4"><div class="bg-gray-200 h-8 w-3/4 rounded"></div><div class="bg-gray-200 h-4 w-1/4 rounded"></div><div class="bg-gray-200 h-6 w-1/3 rounded"></div><div class="bg-gray-200 h-24 rounded"></div></div></div></div>`);
			else if (unref(product)) {
				_push(`<div class="grid grid-cols-1 md:grid-cols-2 gap-8">`);
				if (sectionEnabled("gallery")) {
					_push(`<div><div class="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4"><img${ssrRenderAttr("src", unref(mainImage))}${ssrRenderAttr("alt", unref(product).name)} class="w-full h-full object-cover"></div>`);
					if ((unref(product).images || []).length > 1) {
						_push(`<div class="flex gap-2"><!--[-->`);
						ssrRenderList(unref(product).images, (img, idx) => {
							_push(`<button class="${ssrRenderClass([unref(selectedImage) === idx ? "border-orange-600" : "border-transparent", "w-20 h-20 border-2 rounded overflow-hidden"])}"><img${ssrRenderAttr("src", img.url)}${ssrRenderAttr("alt", unref(product).name)} class="w-full h-full object-cover"></button>`);
						});
						_push(`<!--]--></div>`);
					} else _push(`<!---->`);
					_push(`</div>`);
				} else _push(`<!---->`);
				if (sectionEnabled("info")) {
					_push(`<div><p class="text-sm text-gray-500 mb-1">${ssrInterpolate(unref(product).brand?.name)}</p><h1 class="text-2xl font-bold mb-2">${ssrInterpolate(unref(product).name)}</h1><p class="text-sm text-gray-500 mb-4">SKU: ${ssrInterpolate(unref(product).sku)}</p><div class="flex items-center space-x-3 mb-4">`);
					if (unref(product).sale_price) _push(`<span class="text-3xl font-bold text-orange-600">\$${ssrInterpolate(formatPrice(unref(product).sale_price))}</span>`);
					else _push(`<!---->`);
					_push(`<span class="${ssrRenderClass([unref(product).sale_price ? "text-xl line-through text-gray-400" : "text-3xl font-bold"])}">\$${ssrInterpolate(formatPrice(unref(product).price))}</span></div><div class="flex items-center space-x-4 mb-4">`);
					if (unref(product).stock > 0 && unref(product).stock <= unref(product).min_stock) _push(`<span class="text-sm font-medium text-orange-600">Últimas unidades</span>`);
					else if (unref(product).stock > 0) _push(`<span class="text-sm font-medium text-green-600">En stock (${ssrInterpolate(unref(product).stock)} unidades)</span>`);
					else _push(`<span class="text-sm font-medium text-red-600">Agotado</span>`);
					if (unref(product).warranty) _push(`<span class="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded font-medium">Garantía: ${ssrInterpolate(unref(product).warranty)}</span>`);
					else _push(`<!---->`);
					_push(`</div>`);
					if (unref(product).description_short) _push(`<p class="text-gray-600 mb-6">${ssrInterpolate(unref(product).description_short)}</p>`);
					else _push(`<!---->`);
					_push(`<button type="button" class="${ssrRenderClass([isWishlisted(unref(product).id) ? "text-red-500" : "text-gray-500 hover:text-red-500", "flex items-center space-x-2 text-sm font-medium mb-6 transition-colors"])}"><svg class="${ssrRenderClass([isWishlisted(unref(product).id) ? "text-red-500" : "text-gray-400", "w-5 h-5"])}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg><span>${ssrInterpolate(isWishlisted(unref(product).id) ? "En favoritos" : "Agregar a favoritos")}</span></button></div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			} else {
				_push(`<div class="text-center py-16"><p class="text-gray-500">Producto no encontrado</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/products",
					class: "text-orange-600 hover:underline mt-2 inline-block"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Ver todos los productos`);
						else return [createTextVNode("Ver todos los productos")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			}
			if (unref(product)) {
				_push(`<div class="max-w-7xl mx-auto mt-8 space-y-8"><!--[-->`);
				ssrRenderList(unref(activeSections), (section) => {
					_push(`<!--[-->`);
					if (section === "buy_box") _push(`<div class="flex items-center space-x-4"><div class="flex items-center border border-gray-300 rounded"><button class="px-3 py-2 hover:bg-gray-100">-</button><span class="px-4 py-2 border-x border-gray-300">${ssrInterpolate(unref(quantity))}</span><button class="px-3 py-2 hover:bg-gray-100">+</button></div><button class="flex-1 bg-orange-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-orange-700 transition-colors">Agregar al carrito</button></div>`);
					else _push(`<!---->`);
					if (section === "specs" && unref(product).specs) {
						_push(`<div class="border-t pt-4"><h3 class="font-semibold mb-3">Especificaciones</h3><dl class="grid grid-cols-2 gap-2 text-sm"><!--[-->`);
						ssrRenderList(unref(product).specs, (value, key) => {
							_push(`<!--[--><dt class="text-gray-500">${ssrInterpolate(key)}</dt><dd>${ssrInterpolate(value)}</dd><!--]-->`);
						});
						_push(`<!--]--></dl></div>`);
					} else _push(`<!---->`);
					if (section === "attributes") {
						_push(`<div class="border-t pt-4 mt-4 space-y-2 text-sm text-gray-600">`);
						if (unref(product).material) _push(`<p><strong>Material:</strong> ${ssrInterpolate(unref(product).material)}</p>`);
						else _push(`<!---->`);
						if (unref(product).voltage) _push(`<p><strong>Voltaje:</strong> ${ssrInterpolate(unref(product).voltage)}</p>`);
						else _push(`<!---->`);
						if (unref(product).power) _push(`<p><strong>Potencia:</strong> ${ssrInterpolate(unref(product).power)}</p>`);
						else _push(`<!---->`);
						if (unref(product).capacity) _push(`<p><strong>Capacidad:</strong> ${ssrInterpolate(unref(product).capacity)}</p>`);
						else _push(`<!---->`);
						if (unref(product).weight) _push(`<p><strong>Peso:</strong> ${ssrInterpolate(unref(product).weight)} kg</p>`);
						else _push(`<!---->`);
						if (unref(product).warranty) _push(`<p><strong>Garantía:</strong> ${ssrInterpolate(unref(product).warranty)}</p>`);
						else _push(`<!---->`);
						_push(`</div>`);
					} else _push(`<!---->`);
					if (section === "description" && unref(product).description_long) _push(`<div class="border-t pt-4 mt-4"><h3 class="font-semibold mb-3">Descripción</h3><div class="text-sm text-gray-600 whitespace-pre-line">${ssrInterpolate(unref(product).description_long)}</div></div>`);
					else _push(`<!---->`);
					if (section === "related" && unref(related).length) {
						_push(`<div><h2 class="text-xl font-bold mb-6">Productos Relacionados</h2><div class="grid grid-cols-2 md:grid-cols-4 gap-4"><!--[-->`);
						ssrRenderList(unref(related), (item) => {
							_push(ssrRenderComponent(_component_NuxtLink, {
								key: item.id,
								to: `/products/${item.slug}`,
								class: "bg-white rounded-lg shadow-sm p-3 hover:shadow-md transition-shadow"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`<div class="aspect-square bg-gray-100 rounded mb-2"${_scopeId}><img${ssrRenderAttr("src", item.images?.[0]?.url || "https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen")}${ssrRenderAttr("alt", item.name)} class="w-full h-full object-cover rounded"${_scopeId}></div><p class="text-sm font-medium line-clamp-2"${_scopeId}>${ssrInterpolate(item.name)}</p><p class="text-sm font-bold text-orange-600 mt-1"${_scopeId}>\$${ssrInterpolate(formatPrice(item.sale_price || item.price))}</p>`);
									else return [
										createVNode("div", { class: "aspect-square bg-gray-100 rounded mb-2" }, [createVNode("img", {
											src: item.images?.[0]?.url || "https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen",
											alt: item.name,
											class: "w-full h-full object-cover rounded"
										}, null, 8, ["src", "alt"])]),
										createVNode("p", { class: "text-sm font-medium line-clamp-2" }, toDisplayString(item.name), 1),
										createVNode("p", { class: "text-sm font-bold text-orange-600 mt-1" }, "$" + toDisplayString(formatPrice(item.sale_price || item.price)), 1)
									];
								}),
								_: 2
							}, _parent));
						});
						_push(`<!--]--></div></div>`);
					} else _push(`<!---->`);
					if (section === "reviews") {
						_push(`<div class="mt-4"><h2 class="text-xl font-bold mb-6">Reseñas de Clientes</h2>`);
						if (unref(reviews).length) {
							_push(`<div class="mb-8"><div class="flex items-center space-x-2 mb-6"><div class="flex"><!--[-->`);
							ssrRenderList(5, (i) => {
								_push(`<svg class="${ssrRenderClass([i <= unref(averageRating) ? "text-yellow-400" : "text-gray-300", "w-5 h-5"])}" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
							});
							_push(`<!--]--></div><span class="text-sm text-gray-600">${ssrInterpolate(unref(averageRating).toFixed(1))} de 5 (${ssrInterpolate(unref(reviews).length)} ${ssrInterpolate(unref(reviews).length === 1 ? "reseña" : "reseñas")})</span></div><!--[-->`);
							ssrRenderList(unref(reviews), (review) => {
								_push(`<div class="border-b pb-4 mb-4"><div class="flex items-center justify-between mb-2"><span class="font-medium">${ssrInterpolate(review.customer?.name || "Anónimo")}</span><span class="text-sm text-gray-500">${ssrInterpolate(formatDate(review.created_at))}</span></div><div class="flex mb-2"><!--[-->`);
								ssrRenderList(5, (i) => {
									_push(`<svg class="${ssrRenderClass([i <= review.rating ? "text-yellow-400" : "text-gray-300", "w-4 h-4"])}" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
								});
								_push(`<!--]--></div><p class="text-gray-600 text-sm">${ssrInterpolate(review.comment)}</p></div>`);
							});
							_push(`<!--]--></div>`);
						} else _push(`<div class="text-center py-8 bg-gray-50 rounded-lg"><p class="text-gray-500">Este producto aún no tiene reseñas. ¡Sé el primero en opinar!</p></div>`);
						if (unref(isLoggedIn) && !unref(hasReviewed)) {
							_push(`<div class="bg-gray-50 rounded-lg p-6 mt-6"><h3 class="font-semibold mb-4">Escribe tu reseña</h3><div class="flex items-center space-x-1 mb-4"><!--[-->`);
							ssrRenderList(5, (i) => {
								_push(`<button type="button" class="focus:outline-none"><svg class="${ssrRenderClass([i <= unref(newRating) ? "text-yellow-400" : "text-gray-300", "w-8 h-8 transition-colors"])}" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg></button>`);
							});
							_push(`<!--]--></div><textarea placeholder="Comparte tu opinión sobre este producto..." class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none resize-none" rows="4" maxlength="1000">${ssrInterpolate(unref(newComment))}</textarea><button class="mt-3 bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:opacity-50"${ssrIncludeBooleanAttr(!unref(newRating) || !unref(newComment) || unref(submittingReview)) ? " disabled" : ""}>${ssrInterpolate(unref(submittingReview) ? "Enviando..." : "Enviar reseña")}</button>`);
							if (unref(reviewSubmitted)) _push(`<p class="mt-2 text-sm text-green-600">¡Reseña enviada para revisión!</p>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else if (unref(isLoggedIn) && unref(hasReviewed)) _push(`<div class="bg-gray-50 rounded-lg p-6 mt-6 text-center"><p class="text-gray-500">Ya has reseñado este producto.</p></div>`);
						else _push(`<!---->`);
						_push(`</div>`);
					} else _push(`<!---->`);
					_push(`<!--]-->`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region pages/products/[slug].vue
var _sfc_setup = _slug__vue_vue_type_script_setup_true_lang_default.setup;
_slug__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/[slug].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _slug__default = _slug__vue_vue_type_script_setup_true_lang_default;

export { _slug__default as default };
//# sourceMappingURL=_slug_-DxPdwt5M.mjs.map
