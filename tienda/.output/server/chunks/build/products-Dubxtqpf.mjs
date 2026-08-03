import { _ as _plugin_vue_export_helper_default, u as useRoute, g as useAsyncData, $ as $fetch$2, N as NuxtLink, e as useRuntimeConfig } from '../virtual/entry.mjs';
import { u as useWishlist } from './useWishlist-C2gwdHXJ.mjs';
import { S as StoreBreadcrumb_default } from './StoreBreadcrumb--EotOvK3.mjs';
import { u as useSeo } from './useSeo-DdqqbrXU.mjs';
import { defineComponent, ref, computed, withAsyncContext, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, withModifiers, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderStyle } from 'vue/server-renderer';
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

//#region pages/products/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const config = useRuntimeConfig();
		useSeo({
			title: "Productos",
			description: "Explora nuestro catálogo de productos para ferretería y construcción."
		});
		const wishlist = useWishlist();
		function isWishlisted(id) {
			return wishlist.isWishlisted(id);
		}
		function toggleFavorite(product) {
			wishlist.toggle(product);
		}
		const selectedCategory = ref(null);
		const selectedBrand = ref(null);
		const priceMin = ref(null);
		const priceMax = ref(null);
		const sortBy = ref("created_at");
		const currentPage = ref(1);
		const route = useRoute();
		const queryParams = computed(() => {
			const params = {
				per_page: 12,
				page: currentPage.value,
				sort_by: sortBy.value.replace("-", ""),
				sort_order: sortBy.value.startsWith("-") ? "asc" : "desc"
			};
			if (route.query.search) params.search = route.query.search;
			if (route.query.category) params.category_id = route.query.category;
			if (selectedCategory.value) params.category_id = selectedCategory.value;
			if (selectedBrand.value) params.brand_id = selectedBrand.value;
			if (priceMin.value) params.min_price = priceMin.value;
			if (priceMax.value) params.max_price = priceMax.value;
			return params;
		});
		const { data: productsData, pending: loading } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("products", () => $fetch$2(`${config.public.apiBaseUrl}/products`, { params: queryParams.value }), { watch: [queryParams] })), __temp = await __temp, __restore(), __temp);
		const { data: categoriesData } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("product-categories", () => $fetch$2(`${config.public.apiBaseUrl}/categories`))), __temp = await __temp, __restore(), __temp);
		const { data: brandsData } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("product-brands", () => $fetch$2(`${config.public.apiBaseUrl}/brands/active`))), __temp = await __temp, __restore(), __temp);
		const { data: cardConfigData } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("product-card-config", () => $fetch$2(`${config.public.apiBaseUrl}/store-settings/product-card`).catch(() => ({ data: null })))), __temp = await __temp, __restore(), __temp);
		const cardConfig = computed(() => ({
			layout: "grid",
			columns: 3,
			show_brand: true,
			show_name: true,
			show_price: true,
			show_sale_badge: true,
			show_button: false,
			show_rating: false,
			button_text: "Ver producto",
			image_ratio: "square",
			card_radius: 12,
			card_shadow: true,
			background_color: "#ffffff",
			title_color: "#111827",
			brand_color: "#6b7280",
			price_color: "#ea580c",
			sale_price_color: "#16a34a",
			button_color: "#ea580c",
			button_text_color: "#ffffff",
			font_family: "inherit",
			...cardConfigData.value?.data || {}
		}));
		const products = computed(() => productsData.value?.data || []);
		const pagination = computed(() => productsData.value?.meta || {
			current_page: 1,
			last_page: 1,
			total: 0
		});
		const categories = computed(() => categoriesData.value?.data || []);
		const brands = computed(() => brandsData.value?.data || []);
		const imageRatio = computed(() => {
			return {
				square: "1 / 1",
				portrait: "3 / 4",
				landscape: "4 / 3"
			}[cardConfig.value.image_ratio] || "1 / 1";
		});
		const columns = computed(() => {
			if (cardConfig.value.layout === "list") return 1;
			const c = Number(cardConfig.value.columns) || 3;
			return Math.min(Math.max(c, 2), 6);
		});
		const cardStyle = computed(() => ({
			borderRadius: `${Number(cardConfig.value.card_radius) || 12}px`,
			backgroundColor: cardConfig.value.background_color || "#ffffff",
			boxShadow: cardConfig.value.card_shadow ? "0 1px 3px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.08)" : "none",
			fontFamily: cardConfig.value.font_family || "inherit"
		}));
		const showBrand = computed(() => cardConfig.value.show_brand !== false);
		const showName = computed(() => cardConfig.value.show_name !== false);
		const showPrice = computed(() => cardConfig.value.show_price !== false);
		const showBadge = computed(() => cardConfig.value.show_sale_badge !== false);
		const showButton = computed(() => cardConfig.value.show_button === true);
		const showRating = computed(() => cardConfig.value.show_rating === true);
		function discountPercent(product) {
			const p = Number(product.price);
			const s = Number(product.sale_price);
			if (!s || !p) return 0;
			return Math.round((1 - s / p) * 100);
		}
		function formatPrice(price) {
			return (price || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 });
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreBreadcrumb = StoreBreadcrumb_default;
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))} data-v-223af1ec>`);
			_push(ssrRenderComponent(_component_StoreBreadcrumb, { config: {
				home_text: "Inicio",
				items: [{ text: "Productos" }]
			} }, null, _parent));
			_push(`<div class="flex gap-8" data-v-223af1ec><aside class="w-64 flex-shrink-0" data-v-223af1ec><div class="bg-white rounded-lg shadow-sm p-4 space-y-6" data-v-223af1ec><div data-v-223af1ec><h3 class="font-semibold mb-3" data-v-223af1ec>Categorías</h3><!--[-->`);
			ssrRenderList(unref(categories), (cat) => {
				_push(`<div class="mb-1" data-v-223af1ec><button class="${ssrRenderClass([{ "text-orange-600 font-medium": unref(selectedCategory) === cat.id }, "text-sm text-gray-600 hover:text-orange-600 w-full text-left"])}" data-v-223af1ec>${ssrInterpolate(cat.name)}</button>`);
				if (cat.children?.length) {
					_push(`<div class="ml-3 mt-1" data-v-223af1ec><!--[-->`);
					ssrRenderList(cat.children, (child) => {
						_push(`<button class="${ssrRenderClass([{ "text-orange-600 font-medium": unref(selectedCategory) === child.id }, "text-sm text-gray-500 hover:text-orange-600 w-full text-left block mb-1"])}" data-v-223af1ec>${ssrInterpolate(child.name)}</button>`);
					});
					_push(`<!--]--></div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			});
			_push(`<!--]--></div><div data-v-223af1ec><h3 class="font-semibold mb-3" data-v-223af1ec>Precio</h3><div class="space-y-2" data-v-223af1ec><input${ssrRenderAttr("value", unref(priceMin))} type="number" placeholder="Mín" class="w-full px-3 py-1.5 text-sm border border-gray-300 rounded" data-v-223af1ec><input${ssrRenderAttr("value", unref(priceMax))} type="number" placeholder="Máx" class="w-full px-3 py-1.5 text-sm border border-gray-300 rounded" data-v-223af1ec><button class="w-full text-sm bg-orange-600 text-white py-1.5 rounded hover:bg-orange-700" data-v-223af1ec>Aplicar</button></div></div>`);
			if (unref(brands).length) {
				_push(`<div data-v-223af1ec><h3 class="font-semibold mb-3" data-v-223af1ec>Marcas</h3><!--[-->`);
				ssrRenderList(unref(brands), (brand) => {
					_push(`<div class="mb-1" data-v-223af1ec><label class="flex items-center space-x-2 text-sm cursor-pointer" data-v-223af1ec><input type="checkbox"${ssrIncludeBooleanAttr(unref(selectedBrand) === brand.id) ? " checked" : ""} class="rounded border-gray-300 text-orange-600" data-v-223af1ec><span data-v-223af1ec>${ssrInterpolate(brand.name)}</span></label></div>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			_push(`<button class="w-full text-sm text-gray-500 hover:text-orange-600 py-2 border border-dashed border-gray-300 rounded" data-v-223af1ec>Limpiar filtros</button></div></aside><div class="flex-1" data-v-223af1ec><div class="flex items-center justify-between mb-6" data-v-223af1ec><p class="text-sm text-gray-500" data-v-223af1ec>${ssrInterpolate(unref(pagination).total)} producto(s)</p><select class="text-sm border border-gray-300 rounded px-3 py-1.5" data-v-223af1ec><option value="created_at" data-v-223af1ec${ssrIncludeBooleanAttr(Array.isArray(unref(sortBy)) ? ssrLooseContain(unref(sortBy), "created_at") : ssrLooseEqual(unref(sortBy), "created_at")) ? " selected" : ""}>Más recientes</option><option value="price" data-v-223af1ec${ssrIncludeBooleanAttr(Array.isArray(unref(sortBy)) ? ssrLooseContain(unref(sortBy), "price") : ssrLooseEqual(unref(sortBy), "price")) ? " selected" : ""}>Precio: menor a mayor</option><option value="-price" data-v-223af1ec${ssrIncludeBooleanAttr(Array.isArray(unref(sortBy)) ? ssrLooseContain(unref(sortBy), "-price") : ssrLooseEqual(unref(sortBy), "-price")) ? " selected" : ""}>Precio: mayor a menor</option><option value="name" data-v-223af1ec${ssrIncludeBooleanAttr(Array.isArray(unref(sortBy)) ? ssrLooseContain(unref(sortBy), "name") : ssrLooseEqual(unref(sortBy), "name")) ? " selected" : ""}>Nombre A-Z</option></select></div>`);
			if (unref(loading)) {
				_push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-v-223af1ec><!--[-->`);
				ssrRenderList(6, (i) => {
					_push(`<div class="bg-white rounded-lg shadow-sm p-4 animate-pulse" data-v-223af1ec><div class="bg-gray-200 h-48 rounded mb-4" data-v-223af1ec></div><div class="bg-gray-200 h-4 w-3/4 rounded mb-2" data-v-223af1ec></div><div class="bg-gray-200 h-4 w-1/2 rounded mb-4" data-v-223af1ec></div><div class="bg-gray-200 h-6 w-1/3 rounded" data-v-223af1ec></div></div>`);
				});
				_push(`<!--]--></div>`);
			} else {
				_push(`<div class="product-grid grid grid-cols-1 sm:grid-cols-2 gap-6" style="${ssrRenderStyle({ "--card-cols": unref(columns) })}" data-v-223af1ec><!--[-->`);
				ssrRenderList(unref(products), (product) => {
					_push(ssrRenderComponent(_component_NuxtLink, {
						key: product.id,
						to: `/products/${product.slug}`,
						class: "bg-white overflow-hidden group",
						style: unref(cardStyle)
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="bg-gray-100 relative overflow-hidden" style="${ssrRenderStyle({ aspectRatio: unref(imageRatio) })}" data-v-223af1ec${_scopeId}><img${ssrRenderAttr("src", product.images?.[0]?.url || "https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen")}${ssrRenderAttr("alt", product.name)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" data-v-223af1ec${_scopeId}>`);
								if (unref(showBadge) && product.sale_price) _push(`<div class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded" data-v-223af1ec${_scopeId}> -${ssrInterpolate(discountPercent(product))}% </div>`);
								else _push(`<!---->`);
								_push(`<button type="button" class="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow hover:scale-110 transition-transform"${ssrRenderAttr("title", isWishlisted(product.id) ? "Quitar de favoritos" : "Agregar a favoritos")} data-v-223af1ec${_scopeId}><svg class="${ssrRenderClass([isWishlisted(product.id) ? "text-red-500" : "text-gray-400", "w-4 h-4 transition-colors"])}" fill="currentColor" viewBox="0 0 24 24" data-v-223af1ec${_scopeId}><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" data-v-223af1ec${_scopeId}></path></svg></button></div><div class="p-3" data-v-223af1ec${_scopeId}>`);
								if (unref(showBrand) && product.brand?.name) _push(`<p class="text-xs mb-1" style="${ssrRenderStyle({ color: unref(cardConfig).brand_color })}" data-v-223af1ec${_scopeId}>${ssrInterpolate(product.brand.name)}</p>`);
								else _push(`<!---->`);
								if (unref(showName)) _push(`<h3 class="text-sm font-medium line-clamp-2" style="${ssrRenderStyle({ color: unref(cardConfig).title_color })}" data-v-223af1ec${_scopeId}>${ssrInterpolate(product.name)}</h3>`);
								else _push(`<!---->`);
								if (unref(showRating) && product.rating) {
									_push(`<div class="flex items-center gap-1 mt-1" data-v-223af1ec${_scopeId}><!--[-->`);
									ssrRenderList(5, (i) => {
										_push(`<span class="${ssrRenderClass([i <= Math.round(product.rating) ? "text-yellow-500" : "text-gray-300", "text-sm"])}" data-v-223af1ec${_scopeId}>★</span>`);
									});
									_push(`<!--]--><span class="text-xs text-gray-400" data-v-223af1ec${_scopeId}>${ssrInterpolate(product.rating)}</span></div>`);
								} else _push(`<!---->`);
								if (unref(showPrice)) {
									_push(`<div class="mt-2 flex items-center space-x-2" data-v-223af1ec${_scopeId}>`);
									if (product.sale_price) _push(`<span class="text-base font-bold" style="${ssrRenderStyle({ color: unref(cardConfig).sale_price_color })}" data-v-223af1ec${_scopeId}> \$${ssrInterpolate(formatPrice(product.sale_price))}</span>`);
									else _push(`<!---->`);
									_push(`<span class="${ssrRenderClass(product.sale_price ? "text-xs line-through text-gray-400" : "text-base font-bold")}" style="${ssrRenderStyle(product.sale_price ? void 0 : { color: unref(cardConfig).price_color })}" data-v-223af1ec${_scopeId}> \$${ssrInterpolate(formatPrice(product.price))}</span></div>`);
								} else _push(`<!---->`);
								if (unref(showButton)) _push(`<button type="button" class="mt-3 w-full text-sm font-semibold py-2 px-3 rounded transition-opacity hover:opacity-90" style="${ssrRenderStyle({
									backgroundColor: unref(cardConfig).button_color,
									color: unref(cardConfig).button_text_color
								})}" data-v-223af1ec${_scopeId}>${ssrInterpolate(unref(cardConfig).button_text || "Ver producto")}</button>`);
								else _push(`<!---->`);
								_push(`</div>`);
							} else return [createVNode("div", {
								class: "bg-gray-100 relative overflow-hidden",
								style: { aspectRatio: unref(imageRatio) }
							}, [
								createVNode("img", {
									src: product.images?.[0]?.url || "https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen",
									alt: product.name,
									class: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
								}, null, 8, ["src", "alt"]),
								unref(showBadge) && product.sale_price ? (openBlock(), createBlock("div", {
									key: 0,
									class: "absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded"
								}, " -" + toDisplayString(discountPercent(product)) + "% ", 1)) : createCommentVNode("", true),
								createVNode("button", {
									type: "button",
									class: "absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow hover:scale-110 transition-transform",
									title: isWishlisted(product.id) ? "Quitar de favoritos" : "Agregar a favoritos",
									onClick: withModifiers(($event) => toggleFavorite(product), ["prevent", "stop"])
								}, [(openBlock(), createBlock("svg", {
									class: ["w-4 h-4 transition-colors", isWishlisted(product.id) ? "text-red-500" : "text-gray-400"],
									fill: "currentColor",
									viewBox: "0 0 24 24"
								}, [createVNode("path", { d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" })], 2))], 8, ["title", "onClick"])
							], 4), createVNode("div", { class: "p-3" }, [
								unref(showBrand) && product.brand?.name ? (openBlock(), createBlock("p", {
									key: 0,
									class: "text-xs mb-1",
									style: { color: unref(cardConfig).brand_color }
								}, toDisplayString(product.brand.name), 5)) : createCommentVNode("", true),
								unref(showName) ? (openBlock(), createBlock("h3", {
									key: 1,
									class: "text-sm font-medium line-clamp-2",
									style: { color: unref(cardConfig).title_color }
								}, toDisplayString(product.name), 5)) : createCommentVNode("", true),
								unref(showRating) && product.rating ? (openBlock(), createBlock("div", {
									key: 2,
									class: "flex items-center gap-1 mt-1"
								}, [(openBlock(), createBlock(Fragment, null, renderList(5, (i) => {
									return createVNode("span", {
										key: i,
										class: ["text-sm", i <= Math.round(product.rating) ? "text-yellow-500" : "text-gray-300"]
									}, "★", 2);
								}), 64)), createVNode("span", { class: "text-xs text-gray-400" }, toDisplayString(product.rating), 1)])) : createCommentVNode("", true),
								unref(showPrice) ? (openBlock(), createBlock("div", {
									key: 3,
									class: "mt-2 flex items-center space-x-2"
								}, [product.sale_price ? (openBlock(), createBlock("span", {
									key: 0,
									class: "text-base font-bold",
									style: { color: unref(cardConfig).sale_price_color }
								}, " $" + toDisplayString(formatPrice(product.sale_price)), 5)) : createCommentVNode("", true), createVNode("span", {
									class: product.sale_price ? "text-xs line-through text-gray-400" : "text-base font-bold",
									style: product.sale_price ? void 0 : { color: unref(cardConfig).price_color }
								}, " $" + toDisplayString(formatPrice(product.price)), 7)])) : createCommentVNode("", true),
								unref(showButton) ? (openBlock(), createBlock("button", {
									key: 4,
									type: "button",
									class: "mt-3 w-full text-sm font-semibold py-2 px-3 rounded transition-opacity hover:opacity-90",
									style: {
										backgroundColor: unref(cardConfig).button_color,
										color: unref(cardConfig).button_text_color
									}
								}, toDisplayString(unref(cardConfig).button_text || "Ver producto"), 5)) : createCommentVNode("", true)
							])];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			}
			if (!unref(loading) && !unref(products).length) _push(`<div class="text-center py-16" data-v-223af1ec><svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-223af1ec><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" data-v-223af1ec></path></svg><p class="text-gray-500" data-v-223af1ec>No se encontraron productos</p></div>`);
			else _push(`<!---->`);
			if (unref(pagination).last_page > 1) {
				_push(`<div class="flex justify-center mt-8" data-v-223af1ec><div class="flex space-x-2" data-v-223af1ec><button${ssrIncludeBooleanAttr(unref(pagination).current_page <= 1) ? " disabled" : ""} class="px-3 py-1.5 text-sm border rounded hover:bg-gray-100 disabled:opacity-50" data-v-223af1ec>Anterior</button><!--[-->`);
				ssrRenderList(unref(pagination).last_page, (page) => {
					_push(`<button class="${ssrRenderClass(["px-3 py-1.5 text-sm border rounded", page === unref(pagination).current_page ? "bg-orange-600 text-white border-orange-600" : "hover:bg-gray-100"])}" data-v-223af1ec>${ssrInterpolate(page)}</button>`);
				});
				_push(`<!--]--><button${ssrIncludeBooleanAttr(unref(pagination).current_page >= unref(pagination).last_page) ? " disabled" : ""} class="px-3 py-1.5 text-sm border rounded hover:bg-gray-100 disabled:opacity-50" data-v-223af1ec>Siguiente</button></div></div>`);
			} else _push(`<!---->`);
			_push(`</div></div></div>`);
		};
	}
});
//#endregion
//#region pages/products/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var products_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-223af1ec"]]);

export { products_default as default };
//# sourceMappingURL=products-Dubxtqpf.mjs.map
