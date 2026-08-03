import { c as useApi, b as useCustomerAuth, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useSeo } from './useSeo-DdqqbrXU.mjs';
import { defineComponent, ref, mergeProps, withCtx, createTextVNode, unref, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

//#region pages/account/orders.vue?vue&type=script&setup=true&lang.ts
var orders_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "orders",
	__ssrInlineRender: true,
	setup(__props) {
		useApi();
		const { isLoggedIn} = useCustomerAuth();
		useSeo({ title: "Mis Pedidos" });
		const orders = ref([]);
		const loading = ref(true);
		const pagination = ref({
			current_page: 1,
			last_page: 1,
			total: 0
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
		function statusClass(status) {
			return {
				pending: "bg-yellow-100 text-yellow-800",
				processing: "bg-blue-100 text-blue-800",
				shipped: "bg-purple-100 text-purple-800",
				delivered: "bg-green-100 text-green-800",
				cancelled: "bg-red-100 text-red-800"
			}[status] || "bg-gray-100 text-gray-800";
		}
		function statusLabel(status) {
			return {
				pending: "Pendiente",
				processing: "Procesando",
				shipped: "Enviado",
				delivered: "Entregado",
				cancelled: "Cancelado"
			}[status] || status;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-4xl mx-auto px-4 py-8" }, _attrs))}><div class="flex items-center justify-between mb-6"><h1 class="text-2xl font-bold">Mis Pedidos</h1>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account",
				class: "text-sm text-orange-600 hover:underline"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`← Volver a mi cuenta`);
					else return [createTextVNode("← Volver a mi cuenta")];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			if (!unref(isLoggedIn)) {
				_push(`<div class="text-center py-8"><p class="text-gray-500 mb-4">Debes iniciar sesión para ver tus pedidos.</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/account",
					class: "text-orange-600 underline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Ir a Mi Cuenta`);
						else return [createTextVNode("Ir a Mi Cuenta")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else if (unref(loading)) _push(`<div class="text-center py-8"><span class="text-gray-500">Cargando pedidos...</span></div>`);
			else if (unref(orders).length === 0) {
				_push(`<div class="text-center py-8"><p class="text-gray-500">No tienes pedidos aún.</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/products",
					class: "text-orange-600 underline mt-2 inline-block"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Ir a la tienda`);
						else return [createTextVNode("Ir a la tienda")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else {
				_push(`<div class="space-y-4"><!--[-->`);
				ssrRenderList(unref(orders), (order) => {
					_push(`<div class="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow">`);
					_push(ssrRenderComponent(_component_NuxtLink, {
						to: `/order/${order.order_number}`,
						class: "block"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<div class="flex justify-between items-start"${_scopeId}><div${_scopeId}><p class="font-semibold"${_scopeId}>Pedido #${ssrInterpolate(order.order_number)}</p><p class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(formatDate(order.created_at))}</p></div><span class="${ssrRenderClass([statusClass(order.status), "px-3 py-1 text-xs font-medium rounded-full"])}"${_scopeId}>${ssrInterpolate(statusLabel(order.status))}</span></div><div class="mt-3 flex items-center justify-between"${_scopeId}><div class="text-sm text-gray-600"${_scopeId}>${ssrInterpolate(order.items?.length || 0)} producto(s) — <strong${_scopeId}>\$${ssrInterpolate(formatPrice(order.total))}</strong></div><span class="text-sm text-orange-600 font-medium"${_scopeId}>Ver seguimiento →</span></div>`);
							else return [createVNode("div", { class: "flex justify-between items-start" }, [createVNode("div", null, [createVNode("p", { class: "font-semibold" }, "Pedido #" + toDisplayString(order.order_number), 1), createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(formatDate(order.created_at)), 1)]), createVNode("span", { class: ["px-3 py-1 text-xs font-medium rounded-full", statusClass(order.status)] }, toDisplayString(statusLabel(order.status)), 3)]), createVNode("div", { class: "mt-3 flex items-center justify-between" }, [createVNode("div", { class: "text-sm text-gray-600" }, [createTextVNode(toDisplayString(order.items?.length || 0) + " producto(s) — ", 1), createVNode("strong", null, "$" + toDisplayString(formatPrice(order.total)), 1)]), createVNode("span", { class: "text-sm text-orange-600 font-medium" }, "Ver seguimiento →")])];
						}),
						_: 2
					}, _parent));
					_push(`</div>`);
				});
				_push(`<!--]-->`);
				if (unref(pagination).last_page > 1) {
					_push(`<div class="flex justify-center mt-6"><div class="flex space-x-2"><button${ssrIncludeBooleanAttr(unref(pagination).current_page <= 1) ? " disabled" : ""} class="px-3 py-1.5 text-sm border rounded hover:bg-gray-100 disabled:opacity-50"> Anterior </button><!--[-->`);
					ssrRenderList(unref(pagination).last_page, (page) => {
						_push(`<button class="${ssrRenderClass(["px-3 py-1.5 text-sm border rounded", page === unref(pagination).current_page ? "bg-orange-600 text-white border-orange-600" : "hover:bg-gray-100"])}">${ssrInterpolate(page)}</button>`);
					});
					_push(`<!--]--><button${ssrIncludeBooleanAttr(unref(pagination).current_page >= unref(pagination).last_page) ? " disabled" : ""} class="px-3 py-1.5 text-sm border rounded hover:bg-gray-100 disabled:opacity-50"> Siguiente </button></div></div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region pages/account/orders.vue
var _sfc_setup = orders_vue_vue_type_script_setup_true_lang_default.setup;
orders_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/orders.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var orders_default = orders_vue_vue_type_script_setup_true_lang_default;

export { orders_default as default };
//# sourceMappingURL=orders-WzQf0xIK.mjs.map
