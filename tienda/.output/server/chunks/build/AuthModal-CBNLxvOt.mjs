import { i as __exportAll, a as useRouter, b as useCustomerAuth } from '../virtual/entry.mjs';
import { defineComponent, computed, ref, reactive, watch, unref, useSSRContext } from 'vue';
import { ssrRenderTeleport, ssrRenderList, ssrRenderClass, ssrRenderStyle, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

//#region components/layout/AuthModal.vue?vue&type=script&setup=true&lang.ts
var AuthModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AuthModal",
	__ssrInlineRender: true,
	props: {
		modelValue: { type: Boolean },
		hoverColor: {}
	},
	emits: [
		"update:modelValue",
		"login-success",
		"register-success"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		useRouter();
		useCustomerAuth();
		const hoverColor = computed(() => props.hoverColor || "#ff6f00");
		const tabs = [{
			key: "login",
			label: "Iniciar Sesión"
		}, {
			key: "register",
			label: "Crear Cuenta"
		}];
		const activeTab = ref("login");
		const loading = ref(false);
		const errorMsg = ref("");
		const loginForm = reactive({
			email: "",
			password: ""
		});
		const registerForm = reactive({
			name: "",
			email: "",
			password: "",
			passwordConfirmation: ""
		});
		const showSuccess = ref(false);
		const successTitle = ref("");
		const successMessage = ref("");
		watch(() => props.modelValue, (v) => {
			if (v) {
				loginForm.email = "";
				loginForm.password = "";
				registerForm.name = "";
				registerForm.email = "";
				registerForm.password = "";
				registerForm.passwordConfirmation = "";
				errorMsg.value = "";
				activeTab.value = "login";
				showSuccess.value = false;
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				if (__props.modelValue && !unref(showSuccess)) {
					_push(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"><div class="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden"><div class="flex border-b"><!--[-->`);
					ssrRenderList(tabs, (tab) => {
						_push(`<button class="${ssrRenderClass([unref(activeTab) === tab.key ? "border-b-2 text-orange-600" : "text-gray-500 hover:text-gray-700", "flex-1 py-3 text-sm font-medium text-center transition-colors"])}" style="${ssrRenderStyle(unref(activeTab) === tab.key ? { borderColor: unref(hoverColor) } : {})}">${ssrInterpolate(tab.label)}</button>`);
					});
					_push(`<!--]--></div><div class="p-6">`);
					if (unref(errorMsg)) _push(`<div class="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg">${ssrInterpolate(unref(errorMsg))}</div>`);
					else _push(`<!---->`);
					if (unref(activeTab) === "login") _push(`<form><div class="space-y-4"><div><label class="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label><input${ssrRenderAttr("value", unref(loginForm).email)} type="email" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" placeholder="tu@correo.com"></div><div><label class="block text-sm font-medium text-gray-700 mb-1">Contraseña</label><input${ssrRenderAttr("value", unref(loginForm).password)} type="password" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" placeholder="••••••••"></div><button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="w-full py-2.5 text-white font-medium rounded-lg transition-colors disabled:opacity-50" style="${ssrRenderStyle({ backgroundColor: unref(hoverColor) })}">${ssrInterpolate(unref(loading) ? "Entrando..." : "Iniciar Sesión")}</button></div></form>`);
					else _push(`<!---->`);
					if (unref(activeTab) === "register") _push(`<form><div class="space-y-4"><div><label class="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label><input${ssrRenderAttr("value", unref(registerForm).name)} type="text" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" placeholder="Tu nombre"></div><div><label class="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label><input${ssrRenderAttr("value", unref(registerForm).email)} type="email" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" placeholder="tu@correo.com"></div><div><label class="block text-sm font-medium text-gray-700 mb-1">Contraseña</label><input${ssrRenderAttr("value", unref(registerForm).password)} type="password" required minlength="8" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" placeholder="Mínimo 8 caracteres"></div><div><label class="block text-sm font-medium text-gray-700 mb-1">Confirmar contraseña</label><input${ssrRenderAttr("value", unref(registerForm).passwordConfirmation)} type="password" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" placeholder="Repite la contraseña"></div><button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="w-full py-2.5 text-white font-medium rounded-lg transition-colors disabled:opacity-50" style="${ssrRenderStyle({ backgroundColor: unref(hoverColor) })}">${ssrInterpolate(unref(loading) ? "Creando cuenta..." : "Crear Cuenta")}</button></div></form>`);
					else _push(`<!---->`);
					_push(`<div class="mt-6"><div class="relative mb-4"><div class="absolute inset-0 flex items-center"><div class="w-full border-t border-gray-200"></div></div><div class="relative flex justify-center text-sm"><span class="bg-white px-3 text-gray-500">O continúa con</span></div></div><div class="grid grid-cols-2 gap-3"><button type="button" class="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"><svg class="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"></path><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"></path><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"></path><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"></path></svg> Google </button><button type="button" class="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"><svg class="w-5 h-5" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg> Facebook </button></div></div></div><button class="absolute top-3 right-3 text-gray-400 hover:text-gray-600"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div></div>`);
				} else _push(`<!---->`);
				if (__props.modelValue && unref(showSuccess)) _push(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"><div class="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-8 text-center"><svg class="w-16 h-16 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg><h3 class="text-xl font-bold mt-4">${ssrInterpolate(unref(successTitle))}</h3><p class="text-gray-500 mt-2">${ssrInterpolate(unref(successMessage))}</p><button class="mt-6 px-6 py-2 text-white font-medium rounded-lg transition-colors" style="${ssrRenderStyle({ backgroundColor: unref(hoverColor) })}"> Cerrar </button></div></div>`);
				else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
});
//#endregion
//#region components/layout/AuthModal.vue
var AuthModal_exports = /* @__PURE__ */ __exportAll({ default: () => AuthModal_default });
var _sfc_setup = AuthModal_vue_vue_type_script_setup_true_lang_default.setup;
AuthModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/AuthModal.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AuthModal_default = Object.assign(AuthModal_vue_vue_type_script_setup_true_lang_default, { __name: "AuthModal" });

export { AuthModal_exports as n, AuthModal_default as t };
//# sourceMappingURL=AuthModal-CBNLxvOt.mjs.map
