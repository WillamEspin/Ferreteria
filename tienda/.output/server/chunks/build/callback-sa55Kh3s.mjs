import { u as useRoute, a as useRouter, b as useCustomerAuth, N as NuxtLink } from '../virtual/entry.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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

//#region pages/auth/callback.vue?vue&type=script&setup=true&lang.ts
var callback_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "callback",
	__ssrInlineRender: true,
	setup(__props) {
		useRoute();
		useRouter();
		useCustomerAuth();
		const error = ref("");
		const verified = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex items-center justify-center min-h-[50vh]" }, _attrs))}>`);
			if (unref(error)) {
				_push(`<div class="text-red-600 text-center"><p class="text-lg font-medium">Error</p><p class="text-sm mt-1">${ssrInterpolate(unref(error))}</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/",
					class: "text-orange-600 underline mt-3 inline-block"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Volver al inicio`);
						else return [createTextVNode("Volver al inicio")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else if (unref(verified) === "ok") {
				_push(`<div class="text-center"><svg class="w-12 h-12 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg><p class="mt-3 text-lg font-medium text-green-700">Correo verificado exitosamente</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/account",
					class: "text-orange-600 underline mt-3 inline-block"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Ir a Mi Cuenta`);
						else return [createTextVNode("Ir a Mi Cuenta")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else if (unref(verified) === "already") {
				_push(`<div class="text-center"><p class="text-lg font-medium text-gray-700">El correo ya estaba verificado</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/account",
					class: "text-orange-600 underline mt-3 inline-block"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Ir a Mi Cuenta`);
						else return [createTextVNode("Ir a Mi Cuenta")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else _push(`<div class="text-center"><svg class="w-10 h-10 mx-auto text-orange-500 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg><p class="mt-3 text-gray-600">Iniciando sesión...</p></div>`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region pages/auth/callback.vue
var _sfc_setup = callback_vue_vue_type_script_setup_true_lang_default.setup;
callback_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/auth/callback.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var callback_default = callback_vue_vue_type_script_setup_true_lang_default;

export { callback_default as default };
//# sourceMappingURL=callback-sa55Kh3s.mjs.map
