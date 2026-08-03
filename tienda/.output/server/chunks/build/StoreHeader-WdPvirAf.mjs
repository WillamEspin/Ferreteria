import { i as __exportAll, a as useRouter, d as useCart, c as useApi, b as useCustomerAuth, N as NuxtLink, h as useState, j as appDiagnostics } from '../virtual/entry.mjs';
import { t as AuthModal_default } from './AuthModal-CBNLxvOt.mjs';
import { u as useWishlist } from './useWishlist-C2gwdHXJ.mjs';
import { defineComponent, ref, computed, watch, mergeProps, unref, withCtx, openBlock, createBlock, toDisplayString, createVNode, createTextVNode, withDirectives, vShow, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderStyle, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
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

//#region node_modules/.pnpm/nuxt@4.5.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.7_supports-color@10.2.2___@_551f161565ed3bd91ada93ddff7f3138/node_modules/nuxt/dist/app/compat/interval.js
var setInterval = (() => {
	appDiagnostics.NUXT_E1004();
});
//#endregion
//#region composables/useNotifications.ts
function useNotifications() {
	const api = useApi();
	const { isLoggedIn } = useCustomerAuth();
	const notifications = useState("customer-notifications", () => []);
	const unreadCount = useState("customer-notifications-unread", () => 0);
	let pollTimer = null;
	async function fetchNotifications() {
		if (!isLoggedIn.value) return;
		try {
			const res = await api.get("/customer/notifications", { params: { per_page: 20 } });
			notifications.value = res.data?.data || [];
		} catch {}
	}
	async function fetchUnread() {
		if (!isLoggedIn.value) {
			unreadCount.value = 0;
			return;
		}
		try {
			const res = await api.get("/customer/notifications/unread");
			unreadCount.value = res.data?.data?.unread || 0;
		} catch {
			unreadCount.value = 0;
		}
	}
	async function refresh() {
		await Promise.all([fetchNotifications(), fetchUnread()]);
	}
	function startPolling() {
		stopPolling();
		if (!isLoggedIn.value) return;
		pollTimer = setInterval();
	}
	function stopPolling() {
		if (pollTimer) {
			clearInterval(pollTimer);
			pollTimer = null;
		}
	}
	async function markAsRead(id) {
		try {
			await api.post(`/customer/notifications/${id}/read`);
			const notif = notifications.value.find((n) => n.id === id);
			if (notif && !notif.read_at) {
				notif.read_at = (/* @__PURE__ */ new Date()).toISOString();
				unreadCount.value = Math.max(0, unreadCount.value - 1);
			}
		} catch {}
	}
	async function markAllAsRead() {
		try {
			await api.post("/customer/notifications/read-all");
			notifications.value.forEach((n) => {
				n.read_at = (/* @__PURE__ */ new Date()).toISOString();
			});
			unreadCount.value = 0;
		} catch {}
	}
	watch(isLoggedIn, (loggedIn) => {
		if (loggedIn) {
			refresh();
			startPolling();
		} else {
			stopPolling();
			notifications.value = [];
			unreadCount.value = 0;
		}
	}, { immediate: true });
	return {
		notifications,
		unreadCount,
		refresh,
		fetchNotifications,
		fetchUnread,
		startPolling,
		stopPolling,
		markAsRead,
		markAllAsRead
	};
}
//#endregion
//#region components/layout/StoreHeader.vue?vue&type=script&setup=true&lang.ts
var StoreHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreHeader",
	__ssrInlineRender: true,
	setup(__props) {
		useRouter();
		const cart = useCart();
		const api = useApi();
		const searchQuery = ref("");
		const searchResults = ref([]);
		const showDropdown = ref(false);
		ref(null);
		const { user, isLoggedIn, isVerified} = useCustomerAuth();
		const notifications = useNotifications();
		const wishlist = useWishlist();
		const wishlistCount = computed(() => wishlist.ids.value.length);
		const showAuthModal = ref(false);
		const showUserMenu = ref(false);
		const showNotifications = ref(false);
		ref(null);
		const config = ref({
			logo: {
				url: "",
				width: 160,
				height: 48
			},
			site_name: "Ferretería",
			font_family: "Inter, system-ui, sans-serif",
			background_color: "#ffffff",
			text_color: "#374151",
			hover_color: "#ff6f00",
			is_sticky: true,
			show_search: true,
			layout: "centered",
			navigation: [{
				label: "Inicio",
				link: "/"
			}, {
				label: "Productos",
				link: "/products"
			}]
		});
		function onAuthSuccess() {
			showUserMenu.value = true;
		}
		function timeAgo(date) {
			if (!date) return "";
			const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1e3);
			if (seconds < 60) return "Ahora mismo";
			const minutes = Math.floor(seconds / 60);
			if (minutes < 60) return `Hace ${minutes} min`;
			const hours = Math.floor(minutes / 60);
			if (hours < 24) return `Hace ${hours} h`;
			const days = Math.floor(hours / 24);
			if (days < 7) return `Hace ${days} día${days > 1 ? "s" : ""}`;
			return new Date(date).toLocaleDateString("es-MX", {
				day: "numeric",
				month: "short"
			});
		}
		function formatPrice(price) {
			return (price || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 });
		}
		let debounceTimer = null;
		watch(searchQuery, (val) => {
			if (debounceTimer) clearTimeout(debounceTimer);
			if (!val.trim()) {
				searchResults.value = [];
				showDropdown.value = false;
				return;
			}
			debounceTimer = setTimeout(async () => {
				try {
					const { data } = await api.get("/products/search", { params: {
						q: val,
						limit: 5
					} });
					searchResults.value = data.data || [];
					showDropdown.value = searchResults.value.length > 0;
				} catch {
					searchResults.value = [];
					showDropdown.value = false;
				}
			}, 300);
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_AuthModal = AuthModal_default;
			_push(`<header${ssrRenderAttrs(mergeProps({
				class: ["bg-white shadow-sm z-50", unref(config).is_sticky ? "sticky top-0" : ""],
				style: {
					fontFamily: unref(config).font_family,
					backgroundColor: unref(config).background_color,
					color: unref(config).text_color
				}
			}, _attrs))}><div class="${ssrRenderClass(unref(config).layout === "full-width" ? "w-full px-4" : "max-w-7xl mx-auto px-4")}"><div class="flex items-center justify-between" style="${ssrRenderStyle({ minHeight: "64px" })}">`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "flex items-center space-x-2 shrink-0"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) if (unref(config).logo?.url) _push(`<img${ssrRenderAttr("src", unref(config).logo.url)}${ssrRenderAttr("width", unref(config).logo.width || 160)}${ssrRenderAttr("height", unref(config).logo.height || 48)} alt="Logo" class="object-contain" style="${ssrRenderStyle({ "max-height": "48px" })}"${_scopeId}>`);
					else _push(`<span class="text-2xl font-bold" style="${ssrRenderStyle({ color: unref(config).hover_color })}"${_scopeId}>${ssrInterpolate(unref(config).site_name || "Ferretería")}</span>`);
					else return [unref(config).logo?.url ? (openBlock(), createBlock("img", {
						key: 0,
						src: unref(config).logo.url,
						width: unref(config).logo.width || 160,
						height: unref(config).logo.height || 48,
						alt: "Logo",
						class: "object-contain",
						style: { "max-height": "48px" }
					}, null, 8, [
						"src",
						"width",
						"height"
					])) : (openBlock(), createBlock("span", {
						key: 1,
						class: "text-2xl font-bold",
						style: { color: unref(config).hover_color }
					}, toDisplayString(unref(config).site_name || "Ferretería"), 5))];
				}),
				_: 1
			}, _parent));
			if (unref(config).show_search) {
				_push(`<div class="hidden sm:block flex-1 max-w-lg mx-6"><div class="relative"><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Buscar productos..." class="w-full px-4 py-2 border rounded-lg focus:ring-2 outline-none" style="${ssrRenderStyle({
					borderColor: unref(config).text_color + "33",
					color: unref(config).text_color,
					backgroundColor: "transparent",
					accentColor: unref(config).hover_color
				})}"><button class="absolute right-2 top-1/2 -translate-y-1/2" style="${ssrRenderStyle({ color: unref(config).text_color })}"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button>`);
				if (unref(showDropdown)) {
					_push(`<div class="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border z-50 max-h-80 overflow-y-auto"><!--[-->`);
					ssrRenderList(unref(searchResults), (result) => {
						_push(ssrRenderComponent(_component_NuxtLink, {
							key: result.id,
							to: `/products/${result.slug}`,
							class: "flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors",
							onClick: ($event) => showDropdown.value = false
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<img${ssrRenderAttr("src", result.images?.[0]?.url || "https://placehold.co/48x48/e0e0e0/666?text=Sin+imagen")} alt="" class="w-12 h-12 object-cover rounded"${_scopeId}><div class="flex-1 min-w-0"${_scopeId}><p class="text-sm font-medium truncate"${_scopeId}>${ssrInterpolate(result.name)}</p><p class="text-sm font-bold text-orange-600"${_scopeId}>\$${ssrInterpolate(formatPrice(result.sale_price || result.price))}</p></div>`);
								else return [createVNode("img", {
									src: result.images?.[0]?.url || "https://placehold.co/48x48/e0e0e0/666?text=Sin+imagen",
									alt: "",
									class: "w-12 h-12 object-cover rounded"
								}, null, 8, ["src"]), createVNode("div", { class: "flex-1 min-w-0" }, [createVNode("p", { class: "text-sm font-medium truncate" }, toDisplayString(result.name), 1), createVNode("p", { class: "text-sm font-bold text-orange-600" }, "$" + toDisplayString(formatPrice(result.sale_price || result.price)), 1)])];
							}),
							_: 2
						}, _parent));
					});
					_push(`<!--]-->`);
					if (!unref(searchResults).length && unref(searchQuery).trim()) _push(`<div class="px-4 py-3 text-sm text-gray-500 text-center"> No se encontraron productos </div>`);
					else _push(`<!---->`);
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div></div>`);
			} else _push(`<!---->`);
			_push(`<div class="flex items-center space-x-4 shrink-0">`);
			if (!unref(isLoggedIn)) _push(`<button style="${ssrRenderStyle({ color: unref(config).text_color })}" class="hover:opacity-70" title="Iniciar sesión"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></button>`);
			else {
				_push(`<div class="relative"><button style="${ssrRenderStyle({ color: unref(config).text_color })}" class="hover:opacity-70 relative"${ssrRenderAttr("title", unref(user)?.name || "Mi cuenta")}><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg>`);
				if (!unref(isVerified)) _push(`<span class="absolute -top-1 -right-1 w-2.5 h-2.5 bg-yellow-400 rounded-full" title="Correo no verificado"></span>`);
				else _push(`<!---->`);
				_push(`</button>`);
				if (unref(showUserMenu)) {
					_push(`<div class="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-1 z-50" style="${ssrRenderStyle({ color: "#374151" })}"><div class="px-4 py-2 text-sm font-medium border-b truncate">${ssrInterpolate(unref(user)?.name)}</div>`);
					_push(ssrRenderComponent(_component_NuxtLink, {
						to: "/account",
						class: "block px-4 py-2 text-sm hover:bg-gray-50",
						onClick: ($event) => showUserMenu.value = false
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`Mi Cuenta`);
							else return [createTextVNode("Mi Cuenta")];
						}),
						_: 1
					}, _parent));
					_push(ssrRenderComponent(_component_NuxtLink, {
						to: "/account/orders",
						class: "block px-4 py-2 text-sm hover:bg-gray-50",
						onClick: ($event) => showUserMenu.value = false
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`Mis Pedidos`);
							else return [createTextVNode("Mis Pedidos")];
						}),
						_: 1
					}, _parent));
					if (!unref(isVerified)) _push(`<button class="w-full text-left px-4 py-2 text-sm text-yellow-600 hover:bg-gray-50"> Verificar correo </button>`);
					else _push(`<!---->`);
					_push(`<hr class="my-1"><button class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"> Cerrar Sesión </button></div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			}
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/wishlist",
				style: { color: unref(config).text_color },
				class: "relative hover:opacity-70",
				title: "Favoritos"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"${_scopeId}></path></svg><span class="absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center" style="${ssrRenderStyle([{ backgroundColor: unref(config).hover_color }, unref(wishlistCount) > 0 ? null : { display: "none" }])}"${_scopeId}>${ssrInterpolate(unref(wishlistCount))}</span>`);
					else return [(openBlock(), createBlock("svg", {
						class: "w-6 h-6",
						fill: "none",
						stroke: "currentColor",
						viewBox: "0 0 24 24"
					}, [createVNode("path", {
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						"stroke-width": "2",
						d: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
					})])), withDirectives(createVNode("span", {
						class: "absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center",
						style: { backgroundColor: unref(config).hover_color }
					}, toDisplayString(unref(wishlistCount)), 5), [[vShow, unref(wishlistCount) > 0]])];
				}),
				_: 1
			}, _parent));
			if (unref(isLoggedIn)) {
				_push(`<div class="relative"><button style="${ssrRenderStyle({ color: unref(config).text_color })}" class="relative hover:opacity-70" title="Notificaciones"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>`);
				if (unref(notifications).unreadCount > 0) _push(`<span class="absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse" style="${ssrRenderStyle({ backgroundColor: "#ef4444" })}">${ssrInterpolate(unref(notifications).unreadCount > 99 ? "99+" : unref(notifications).unreadCount)}</span>`);
				else _push(`<!---->`);
				_push(`</button>`);
				if (unref(showNotifications)) {
					_push(`<div class="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border py-1 z-50" style="${ssrRenderStyle({ color: "#374151" })}"><div class="flex items-center justify-between px-4 py-2 border-b"><span class="text-sm font-semibold">Notificaciones</span>`);
					if (unref(notifications).unreadCount > 0) _push(`<button class="text-xs text-orange-600 hover:underline"> Marcar todas como leídas </button>`);
					else _push(`<!---->`);
					_push(`</div><div class="max-h-80 overflow-y-auto">`);
					if (!unref(notifications).notifications.length) _push(`<div class="px-4 py-8 text-center text-sm text-gray-500"> No tienes notificaciones </div>`);
					else _push(`<!---->`);
					_push(`<!--[-->`);
					ssrRenderList(unref(notifications).notifications, (notif) => {
						_push(`<button class="${ssrRenderClass([!notif.read_at ? "bg-orange-50/50" : "", "w-full text-left px-4 py-3 hover:bg-gray-50 border-b last:border-0 transition-colors"])}"><div class="flex items-start space-x-2">`);
						if (!notif.read_at) _push(`<span class="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style="${ssrRenderStyle({ backgroundColor: "#ef4444" })}"></span>`);
						else _push(`<!---->`);
						_push(`<div class="flex-1 min-w-0"><p class="text-sm font-medium">${ssrInterpolate(notif.title)}</p>`);
						if (notif.message) _push(`<p class="text-xs text-gray-500 line-clamp-2">${ssrInterpolate(notif.message)}</p>`);
						else _push(`<!---->`);
						_push(`<p class="text-[11px] text-gray-400 mt-1">${ssrInterpolate(timeAgo(notif.created_at))}</p></div></div></button>`);
					});
					_push(`<!--]--></div></div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/cart",
				style: { color: unref(config).text_color },
				class: "relative hover:opacity-70",
				title: "Carrito"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"${_scopeId}></path></svg><span class="absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center" style="${ssrRenderStyle([{ backgroundColor: unref(config).hover_color }, unref(cart).totalItems > 0 ? null : { display: "none" }])}"${_scopeId}>${ssrInterpolate(unref(cart).totalItems)}</span>`);
					else return [(openBlock(), createBlock("svg", {
						class: "w-6 h-6",
						fill: "none",
						stroke: "currentColor",
						viewBox: "0 0 24 24"
					}, [createVNode("path", {
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						"stroke-width": "2",
						d: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
					})])), withDirectives(createVNode("span", {
						class: "absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center",
						style: { backgroundColor: unref(config).hover_color }
					}, toDisplayString(unref(cart).totalItems), 5), [[vShow, unref(cart).totalItems > 0]])];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			if (unref(config).navigation?.length) {
				_push(`<nav class="hidden md:flex items-center space-x-6 py-3 border-t" style="${ssrRenderStyle({ borderColor: unref(config).text_color + "1a" })}"><!--[-->`);
				ssrRenderList(unref(config).navigation, (item) => {
					_push(ssrRenderComponent(_component_NuxtLink, {
						key: item.label,
						to: item.link,
						class: "text-sm font-medium transition-colors",
						style: { color: unref(config).text_color },
						onMouseenter: ($event) => $event.target.style.color = unref(config).hover_color,
						onMouseleave: ($event) => $event.target.style.color = unref(config).text_color
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(item.label)}`);
							else return [createTextVNode(toDisplayString(item.label), 1)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></nav>`);
			} else _push(`<!---->`);
			_push(`</div>`);
			_push(ssrRenderComponent(_component_AuthModal, {
				modelValue: unref(showAuthModal),
				"onUpdate:modelValue": ($event) => isRef(showAuthModal) ? showAuthModal.value = $event : null,
				"hover-color": unref(config).hover_color,
				onLoginSuccess: onAuthSuccess,
				onRegisterSuccess: onAuthSuccess
			}, null, _parent));
			_push(`</header>`);
		};
	}
});
//#endregion
//#region components/layout/StoreHeader.vue
var StoreHeader_exports = /* @__PURE__ */ __exportAll({ default: () => StoreHeader_default });
var _sfc_setup = StoreHeader_vue_vue_type_script_setup_true_lang_default.setup;
StoreHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/StoreHeader.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StoreHeader_default = Object.assign(StoreHeader_vue_vue_type_script_setup_true_lang_default, { __name: "StoreHeader" });

export { StoreHeader_exports as n, StoreHeader_default as t };
//# sourceMappingURL=StoreHeader-WdPvirAf.mjs.map
