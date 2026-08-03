import { u as useRoute, c as useApi } from '../virtual/entry.mjs';
import { S as StoreBreadcrumb_default } from './StoreBreadcrumb--EotOvK3.mjs';
import { S as StorePageRenderer_default } from './StorePageRenderer-B9Ea1Rvl.mjs';
import { defineComponent, ref, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderList, ssrRenderStyle } from 'vue/server-renderer';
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

//#region pages/page/[slug].vue?vue&type=script&setup=true&lang.ts
var _slug__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[slug]",
	__ssrInlineRender: true,
	setup(__props) {
		useRoute();
		useApi();
		const pageComponents = ref([]);
		const pageContent = ref(null);
		const loading = ref(true);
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
			if (section.type === "products") return "<div class=\"grid grid-cols-2 md:grid-cols-4 gap-4\">" + Array(4).fill(0).map(() => "<div class=\"border rounded p-4 text-center\"><div class=\"bg-gray-100 h-32 mb-2 rounded\"></div><div class=\"text-sm font-medium\">Producto</div><div class=\"text-xs text-gray-500\">$0.00</div></div>").join("") + "</div>";
			return section.content || "";
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreBreadcrumb = StoreBreadcrumb_default;
			const _component_StorePageRenderer = StorePageRenderer_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_StoreBreadcrumb, { config: { home_text: "Inicio" } }, null, _parent));
			if (unref(loading)) _push(`<div class="d-flex justify-center pa-8"><span>Cargando...</span></div>`);
			else if (unref(pageContent)) {
				_push(`<div class="${ssrRenderClass(unref(pageContent).layout === "boxed" ? "max-w-4xl mx-auto px-4" : "")}">`);
				if (unref(pageContent).title) _push(`<div class="text-2xl font-bold mb-4 px-4">${ssrInterpolate(unref(pageContent).title)}</div>`);
				else _push(`<!---->`);
				if (unref(pageContent).sections?.length) {
					_push(`<!--[-->`);
					ssrRenderList(unref(pageContent).sections, (section) => {
						_push(`<div style="${ssrRenderStyle({ background: section.bg_color })}" class="${ssrRenderClass(section.padding)}"><div class="${ssrRenderClass(getSizeClass(section.size))}"><div class="${ssrRenderClass({
							"text-left": section.align === "left",
							"text-center": section.align === "center",
							"text-right": section.align === "right"
						})}">${renderSection(section) ?? ""}</div></div></div>`);
					});
					_push(`<!--]-->`);
				} else _push(`<div class="px-4">${unref(pageContent).content ?? ""}</div>`);
				_push(`</div>`);
			} else _push(ssrRenderComponent(_component_StorePageRenderer, { components: unref(pageComponents) }, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region pages/page/[slug].vue
var _sfc_setup = _slug__vue_vue_type_script_setup_true_lang_default.setup;
_slug__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/page/[slug].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _slug__default = _slug__vue_vue_type_script_setup_true_lang_default;

export { _slug__default as default };
//# sourceMappingURL=_slug_-DeUPOOUZ.mjs.map
