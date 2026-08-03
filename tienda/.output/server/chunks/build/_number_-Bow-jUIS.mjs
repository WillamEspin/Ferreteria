import { u as useRoute, c as useApi, b as useCustomerAuth, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useSeo } from './useSeo-DdqqbrXU.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderStyle, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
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

//#region pages/order/[number].vue?vue&type=script&setup=true&lang.ts
var _number__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[number]",
	__ssrInlineRender: true,
	setup(__props) {
		useRoute();
		useApi();
		const { isLoggedIn} = useCustomerAuth();
		useSeo({ title: "Seguimiento de Pedido" });
		const order = ref(null);
		const loading = ref(true);
		const steps = computed(() => {
			const statuses = [
				{
					status: "pending",
					label: "Pedido realizado",
					icon: "1"
				},
				{
					status: "processing",
					label: "En proceso",
					icon: "2"
				},
				{
					status: "shipped",
					label: "En camino",
					icon: "3"
				},
				{
					status: "delivered",
					label: "Entregado",
					icon: "4"
				}
			];
			const current = statusIndex(order.value?.status);
			return statuses.map((s, i) => ({
				...s,
				completed: i <= current,
				date: i <= current ? order.value?.updated_at : null
			}));
		});
		const progressPercent = computed(() => {
			if (!order.value || order.value.status === "cancelled") return 0;
			const total = steps.value.length - 1;
			return statusIndex(order.value?.status) / total * 100;
		});
		function statusIndex(status) {
			return {
				pending: 0,
				processing: 1,
				shipped: 2,
				delivered: 3
			}[status] ?? -1;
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
		function formatAddress(addr) {
			if (!addr) return "No disponible";
			return [
				addr.address,
				addr.city,
				addr.state,
				addr.zipcode
			].filter(Boolean).join(", ") || "No disponible";
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-3xl mx-auto px-4 py-8" }, _attrs))}>`);
			if (!unref(isLoggedIn)) {
				_push(`<div class="text-center py-16"><p class="text-gray-500 mb-4">Debes iniciar sesión para ver el seguimiento de tu pedido.</p>`);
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
			} else if (unref(loading)) _push(`<div class="text-center py-16"><span class="text-gray-500">Cargando pedido...</span></div>`);
			else if (!unref(order)) {
				_push(`<div class="text-center py-16"><p class="text-gray-500">No se encontró el pedido.</p>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/account/orders",
					class: "text-orange-600 underline mt-2 inline-block"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Mis pedidos`);
						else return [createTextVNode("Mis pedidos")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else {
				_push(`<div><div class="flex items-center justify-between mb-6"><h1 class="text-2xl font-bold">Seguimiento de Pedido</h1>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/account/orders",
					class: "text-sm text-orange-600 hover:underline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`← Mis pedidos`);
						else return [createTextVNode("← Mis pedidos")];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="bg-white border rounded-lg p-6 mb-6"><div class="flex flex-wrap items-center justify-between gap-4"><div><p class="text-sm text-gray-500">Pedido</p><p class="font-bold text-lg">#${ssrInterpolate(unref(order).order_number)}</p><p class="text-sm text-gray-500 mt-1">Realizado el ${ssrInterpolate(formatDate(unref(order).created_at))}</p></div><div class="text-right"><span class="${ssrRenderClass([statusClass(unref(order).status), "inline-block px-4 py-1.5 text-sm font-medium rounded-full"])}">${ssrInterpolate(statusLabel(unref(order).status))}</span><p class="text-sm text-gray-500 mt-2">Total: <strong>\$${ssrInterpolate(formatPrice(unref(order).total))}</strong></p></div></div></div>`);
				if (unref(order).status !== "cancelled") {
					_push(`<div class="bg-white border rounded-lg p-6 mb-6"><div class="relative"><div class="absolute top-5 left-0 right-0 h-0.5 bg-gray-200"></div><div class="absolute top-5 left-0 h-0.5 bg-orange-600 transition-all duration-500" style="${ssrRenderStyle({ width: `${unref(progressPercent)}%` })}"></div><div class="relative flex justify-between"><!--[-->`);
					ssrRenderList(unref(steps), (step) => {
						_push(`<div class="flex flex-col items-center text-center" style="${ssrRenderStyle({ width: `${100 / unref(steps).length}%` })}"><div class="${ssrRenderClass([step.completed ? "bg-orange-600 border-orange-600 text-white" : "bg-white border-gray-300 text-gray-400", "w-10 h-10 rounded-full flex items-center justify-center border-2 z-10"])}">`);
						if (step.completed) _push(`<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`);
						else _push(`<span class="text-xs font-semibold">${ssrInterpolate(step.icon)}</span>`);
						_push(`</div><p class="${ssrRenderClass([step.completed ? "text-gray-900" : "text-gray-400", "mt-2 text-xs font-medium"])}">${ssrInterpolate(step.label)}</p>`);
						if (step.date) _push(`<p class="text-[11px] text-gray-400">${ssrInterpolate(formatDate(step.date))}</p>`);
						else _push(`<!---->`);
						_push(`</div>`);
					});
					_push(`<!--]--></div></div></div>`);
				} else _push(`<div class="bg-red-50 border border-red-200 rounded-lg p-6 mb-6 text-center"><p class="text-red-700 font-medium">Este pedido fue cancelado</p></div>`);
				_push(`<div class="bg-white border rounded-lg p-6 mb-6"><h2 class="font-semibold mb-4">Artículos del pedido</h2><!--[-->`);
				ssrRenderList(unref(order).items, (item) => {
					_push(`<div class="flex items-center space-x-4 py-3 border-b last:border-0"><div class="w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0"><img${ssrRenderAttr("src", item.product?.images?.[0]?.url || "https://placehold.co/64x64/e0e0e0/666?text=Sin+imagen")}${ssrRenderAttr("alt", item.product_name)} class="w-full h-full object-cover"></div><div class="flex-1 min-w-0">`);
					if (item.product) _push(ssrRenderComponent(_component_NuxtLink, {
						to: `/products/${item.product.slug}`,
						class: "text-sm font-medium hover:text-orange-600 line-clamp-1"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(item.product_name)}`);
							else return [createTextVNode(toDisplayString(item.product_name), 1)];
						}),
						_: 2
					}, _parent));
					else _push(`<p class="text-sm font-medium">${ssrInterpolate(item.product_name)}</p>`);
					_push(`<p class="text-xs text-gray-500">Cantidad: ${ssrInterpolate(item.quantity)} · SKU: ${ssrInterpolate(item.sku)}</p></div><div class="text-right text-sm"><p class="font-semibold">\$${ssrInterpolate(formatPrice(item.total))}</p></div></div>`);
				});
				_push(`<!--]--></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6"><div class="bg-white border rounded-lg p-6"><h2 class="font-semibold mb-2">Dirección de Envío</h2><p class="text-sm text-gray-600 whitespace-pre-line">${ssrInterpolate(formatAddress(unref(order).shipping_address))}</p></div><div class="bg-white border rounded-lg p-6"><h2 class="font-semibold mb-2">Método de Pago</h2><p class="text-sm text-gray-600 capitalize">${ssrInterpolate(unref(order).payment_method)}</p><p class="text-sm text-gray-600 capitalize mt-1">${ssrInterpolate(unref(order).payment_status)}</p><p class="text-sm text-gray-600 capitalize mt-1">Envío: ${ssrInterpolate(unref(order).shipping_method)}</p></div></div>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/products",
					class: "inline-block bg-orange-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Seguir comprando `);
						else return [createTextVNode(" Seguir comprando ")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region pages/order/[number].vue
var _sfc_setup = _number__vue_vue_type_script_setup_true_lang_default.setup;
_number__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/order/[number].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _number__default = _number__vue_vue_type_script_setup_true_lang_default;

export { _number__default as default };
//# sourceMappingURL=_number_-Bow-jUIS.mjs.map
