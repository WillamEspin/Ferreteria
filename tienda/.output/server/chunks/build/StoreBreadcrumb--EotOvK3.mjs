import { u as useRoute, N as NuxtLink } from '../virtual/entry.mjs';
import { defineComponent, computed, mergeProps, withCtx, createTextVNode, toDisplayString, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';

//#region components/store/StoreBreadcrumb.vue?vue&type=script&setup=true&lang.ts
var StoreBreadcrumb_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreBreadcrumb",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const route = useRoute();
		const crumbs = computed(() => {
			if (props.config.items?.length) return props.config.items.map((item) => ({
				label: item.text,
				to: item.to
			}));
			const parts = route.path.split("/").filter(Boolean);
			return parts.map((part, idx) => ({
				label: part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, " "),
				to: "/" + parts.slice(0, idx + 1).join("/")
			}));
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<nav${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-3" }, _attrs))}><ol class="flex items-center space-x-2 text-sm text-gray-500"><li>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "hover:text-orange-600"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(__props.config.home_text || "Inicio")}`);
					else return [createTextVNode(toDisplayString(__props.config.home_text || "Inicio"), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</li><!--[-->`);
			ssrRenderList(unref(crumbs), (crumb, idx) => {
				_push(`<li class="flex items-center space-x-2"><span>/</span>`);
				if (idx < unref(crumbs).length - 1) _push(ssrRenderComponent(_component_NuxtLink, {
					to: crumb.to,
					class: "hover:text-orange-600"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(crumb.label)}`);
						else return [createTextVNode(toDisplayString(crumb.label), 1)];
					}),
					_: 2
				}, _parent));
				else _push(`<span class="text-gray-900 font-medium">${ssrInterpolate(crumb.label)}</span>`);
				_push(`</li>`);
			});
			_push(`<!--]--></ol></nav>`);
		};
	}
});
//#endregion
//#region components/store/StoreBreadcrumb.vue
var _sfc_setup = StoreBreadcrumb_vue_vue_type_script_setup_true_lang_default.setup;
StoreBreadcrumb_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreBreadcrumb.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StoreBreadcrumb_default = Object.assign(StoreBreadcrumb_vue_vue_type_script_setup_true_lang_default, { __name: "StoreBreadcrumb" });

export { StoreBreadcrumb_default as S };
//# sourceMappingURL=StoreBreadcrumb--EotOvK3.mjs.map
