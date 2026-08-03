import { g as useAsyncData, $ as $fetch$2, e as useRuntimeConfig } from '../virtual/entry.mjs';
import { S as StorePageRenderer_default } from './StorePageRenderer-B9Ea1Rvl.mjs';
import { u as useSeo } from './useSeo-DdqqbrXU.mjs';
import { defineComponent, ref, withAsyncContext, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderStyle, ssrRenderClass, ssrRenderComponent } from 'vue/server-renderer';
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
import './StoreFooter-DKqh5T3l.mjs';
import './StoreHeader-WdPvirAf.mjs';
import './AuthModal-CBNLxvOt.mjs';
import './useWishlist-C2gwdHXJ.mjs';
import './StoreBreadcrumb--EotOvK3.mjs';

//#region pages/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const config = useRuntimeConfig();
		const pageComponents = ref([]);
		const pageSections = ref(null);
		useSeo({ title: "Inicio" });
		function getSizeClass(size) {
			return {
				full: "w-full",
				container: "max-w-6xl mx-auto px-4",
				narrow: "max-w-3xl mx-auto px-4"
			}[size] || "w-full";
		}
		function renderSection(section) {
			if (section.type === "text") return `<div style="color:${section.text_color}">${section.content || ""}</div>`;
			if (section.type === "html") return section.content || "";
			if (section.type === "separator") return "<hr class=\"border-t-2 border-gray-200 my-4\" />";
			if (section.type === "image") return section.content ? `<img src="${section.content}" class="max-w-full h-auto" style="max-height:400px" />` : "";
			if (section.type === "banner") return `<div class="p-8 rounded text-center" style="background:${section.bg_color};color:${section.text_color}"><div class="text-xl font-bold mb-2">${section.content || ""}</div></div>`;
			return section.content || "";
		}
		const { data: pageData } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("home-page", () => $fetch$2(`${config.public.apiBaseUrl}/pages/home`).catch(() => ({ data: null })))), __temp = await __temp, __restore(), __temp);
		const { data: sectionsData } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("home-sections", () => $fetch$2(`${config.public.apiBaseUrl}/store-settings/page/inicio`).catch(() => ({ data: null })))), __temp = await __temp, __restore(), __temp);
		if (pageData.value?.data?.components?.length) pageComponents.value = pageData.value.data.components;
		else if (sectionsData.value?.data?.sections?.length) pageSections.value = sectionsData.value.data.sections;
		else pageComponents.value = getDefaultHomeComponents();
		function getDefaultHomeComponents() {
			return [
				{
					id: "slider-1",
					type: "slider",
					config: {
						slides: [{
							image: "https://placehold.co/1920x600/orange/white?text=Ofertas+Especiales",
							title: "Ofertas Especiales",
							subtitle: "Hasta 50% de descuento"
						}, {
							image: "https://placehold.co/1920x600/333/white?text=Herramientas+Profesionales",
							title: "Herramientas Profesionales",
							subtitle: "Calidad y garantía"
						}],
						autoplay: true,
						interval: 5e3
					}
				},
				{
					id: "categories-1",
					type: "categories",
					config: {
						title: "Categorías",
						layout: "grid"
					}
				},
				{
					id: "products-featured",
					type: "products",
					config: {
						title: "Productos Destacados",
						type: "featured",
						limit: 8,
						layout: "grid"
					}
				},
				{
					id: "brands-1",
					type: "brands",
					config: {
						title: "Nuestras Marcas",
						layout: "carousel"
					}
				},
				{
					id: "promotions-1",
					type: "promotions",
					config: {
						title: "Promociones",
						layout: "grid"
					}
				}
			];
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StorePageRenderer = StorePageRenderer_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (unref(pageSections)?.length) {
				_push(`<!--[-->`);
				ssrRenderList(unref(pageSections), (section) => {
					_push(`<div style="${ssrRenderStyle({ background: section.bg_color })}" class="${ssrRenderClass(section.padding)}"><div class="${ssrRenderClass(getSizeClass(section.size))}"><div class="${ssrRenderClass({
						"text-left": section.align === "left",
						"text-center": section.align === "center",
						"text-right": section.align === "right"
					})}">${renderSection(section) ?? ""}</div></div></div>`);
				});
				_push(`<!--]-->`);
			} else _push(ssrRenderComponent(_component_StorePageRenderer, { components: unref(pageComponents) }, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region pages/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = index_vue_vue_type_script_setup_true_lang_default;

export { pages_default as default };
//# sourceMappingURL=pages-DLRTDITC.mjs.map
