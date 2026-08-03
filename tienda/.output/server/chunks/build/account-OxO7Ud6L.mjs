import { a as useRouter, b as useCustomerAuth, N as NuxtLink } from '../virtual/entry.mjs';
import { t as AuthModal_default } from './AuthModal-CBNLxvOt.mjs';
import { defineComponent, ref, reactive, watch, mergeProps, unref, withCtx, createTextVNode, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderAttr, ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderClass, ssrRenderComponent } from 'vue/server-renderer';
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

//#region pages/account.vue?vue&type=script&setup=true&lang.ts
var account_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "account",
	__ssrInlineRender: true,
	setup(__props) {
		useRouter();
		const { user, isLoggedIn, isVerified} = useCustomerAuth();
		const showAuthModal = ref(false);
		const saving = ref(false);
		const saveMessage = ref("");
		const saveError = ref(false);
		const form = reactive({
			name: "",
			email: "",
			phone: "",
			whatsapp: "",
			document_number: "",
			address: "",
			city: "",
			state: "",
			zipcode: ""
		});
		function fillForm() {
			form.name = user.value?.name || "";
			form.email = user.value?.email || "";
			form.phone = user.value?.phone || "";
			form.whatsapp = user.value?.whatsapp || "";
			form.document_number = user.value?.document_number || "";
			form.address = user.value?.address || "";
			form.city = user.value?.city || "";
			form.state = user.value?.state || "";
			form.zipcode = user.value?.zipcode || "";
		}
		watch(user, fillForm, { deep: true });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_AuthModal = AuthModal_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-2xl mx-auto px-4 py-8" }, _attrs))}><h1 class="text-2xl font-bold mb-6">Mi Cuenta</h1>`);
			if (!unref(isLoggedIn)) _push(`<div class="text-center py-8"><p class="text-gray-500 mb-4">Debes iniciar sesión para ver tu cuenta.</p><button class="px-6 py-2 text-white rounded-lg" style="${ssrRenderStyle({ backgroundColor: "#ff6f00" })}"> Iniciar Sesión </button></div>`);
			else {
				_push(`<div class="space-y-6">`);
				if (!unref(isVerified)) _push(`<div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800"> Tu correo electrónico no ha sido verificado. <button class="underline font-medium ml-1">Reenviar correo de verificación</button></div>`);
				else _push(`<!---->`);
				_push(`<div class="bg-white border rounded-lg p-6"><h2 class="text-lg font-semibold mb-4">Información Personal</h2><form class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="block text-sm text-gray-500 mb-1">Nombre</label><input${ssrRenderAttr("value", unref(form).name)} type="text" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div><div><label class="block text-sm text-gray-500 mb-1">Correo electrónico</label><input${ssrRenderAttr("value", unref(form).email)} type="email" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div><div><label class="block text-sm text-gray-500 mb-1">Teléfono</label><input${ssrRenderAttr("value", unref(form).phone)} type="tel" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div><div><label class="block text-sm text-gray-500 mb-1">WhatsApp</label><input${ssrRenderAttr("value", unref(form).whatsapp)} type="tel" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div><div><label class="block text-sm text-gray-500 mb-1">RFC</label><input${ssrRenderAttr("value", unref(form).document_number)} type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div><div><label class="block text-sm text-gray-500 mb-1">Dirección</label><input${ssrRenderAttr("value", unref(form).address)} type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div><div><label class="block text-sm text-gray-500 mb-1">Ciudad</label><input${ssrRenderAttr("value", unref(form).city)} type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div><div><label class="block text-sm text-gray-500 mb-1">Estado</label><input${ssrRenderAttr("value", unref(form).state)} type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div><div><label class="block text-sm text-gray-500 mb-1">Código Postal</label><input${ssrRenderAttr("value", unref(form).zipcode)} type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></div><button type="submit" class="sm:col-span-2 px-6 py-2 text-white rounded-lg font-medium disabled:opacity-50" style="${ssrRenderStyle({ backgroundColor: "#ff6f00" })}"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""}>${ssrInterpolate(unref(saving) ? "Guardando..." : "Guardar cambios")}</button>`);
				if (unref(saveMessage)) _push(`<p class="${ssrRenderClass([unref(saveError) ? "text-red-600" : "text-green-600", "sm:col-span-2 text-sm"])}">${ssrInterpolate(unref(saveMessage))}</p>`);
				else _push(`<!---->`);
				_push(`</form></div><div class="bg-white border rounded-lg p-6"><h2 class="text-lg font-semibold mb-4">Mis Pedidos</h2><p class="text-gray-500 text-sm">Consulta el estado de tus pedidos y su seguimiento.</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/account/orders",
					class: "inline-block mt-3 text-sm font-medium",
					style: { color: "#ff6f00" }
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Ver pedidos →`);
						else return [createTextVNode("Ver pedidos →")];
					}),
					_: 1
				}, _parent));
				_push(`</div><button class="text-red-600 text-sm font-medium hover:underline"> Cerrar Sesión </button></div>`);
			}
			_push(ssrRenderComponent(_component_AuthModal, {
				modelValue: unref(showAuthModal),
				"onUpdate:modelValue": ($event) => isRef(showAuthModal) ? showAuthModal.value = $event : null
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region pages/account.vue
var _sfc_setup = account_vue_vue_type_script_setup_true_lang_default.setup;
account_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var account_default = account_vue_vue_type_script_setup_true_lang_default;

export { account_default as default };
//# sourceMappingURL=account-OxO7Ud6L.mjs.map
