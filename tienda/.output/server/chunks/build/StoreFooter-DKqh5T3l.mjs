import { i as __exportAll, c as useApi, N as NuxtLink } from '../virtual/entry.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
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

//#region components/layout/StoreFooter.vue?vue&type=script&setup=true&lang.ts
var StoreFooter_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreFooter",
	__ssrInlineRender: true,
	setup(__props) {
		useApi();
		const email = ref("");
		const config = ref({
			background_color: "#111827",
			text_color: "#d1d5db",
			title_color: "#ffffff",
			link_color: "#9ca3af",
			link_hover_color: "#ff6f00",
			font_family: "Inter, system-ui, sans-serif",
			columns: [],
			copyright_text: "",
			show_copyright: true
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<footer${ssrRenderAttrs(mergeProps({ style: {
				fontFamily: unref(config).font_family,
				backgroundColor: unref(config).background_color,
				color: unref(config).text_color
			} }, _attrs))}><div class="max-w-7xl mx-auto px-4 py-12"><div class="grid gap-8" style="${ssrRenderStyle({ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" })}"><!--[-->`);
			ssrRenderList(unref(config).columns, (col) => {
				_push(`<div>`);
				if (col.title) _push(`<h3 class="text-lg font-bold mb-4" style="${ssrRenderStyle({ color: unref(config).title_color })}">${ssrInterpolate(col.title)}</h3>`);
				else _push(`<!---->`);
				if (col.type === "about") _push(`<div><p class="text-sm leading-relaxed" style="${ssrRenderStyle({ color: unref(config).text_color })}">${ssrInterpolate(col.content)}</p></div>`);
				else _push(`<!---->`);
				if (col.type === "links") {
					_push(`<ul class="space-y-2 text-sm list-none p-0"><!--[-->`);
					ssrRenderList(col.items, (item) => {
						_push(`<li>`);
						_push(ssrRenderComponent(_component_NuxtLink, {
							to: item.link,
							style: { color: unref(config).link_color },
							class: "transition-colors no-underline",
							onMouseenter: ($event) => $event.target.style.color = unref(config).link_hover_color,
							onMouseleave: ($event) => $event.target.style.color = unref(config).link_color
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(item.label)}`);
								else return [createTextVNode(toDisplayString(item.label), 1)];
							}),
							_: 2
						}, _parent));
						_push(`</li>`);
					});
					_push(`<!--]--></ul>`);
				} else _push(`<!---->`);
				if (col.type === "contact") {
					_push(`<div class="text-sm space-y-3">`);
					if (col.phone) _push(`<div class="flex items-center space-x-2"><svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="${ssrRenderStyle({ color: unref(config).link_hover_color })}"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg><span>${ssrInterpolate(col.phone)}</span></div>`);
					else _push(`<!---->`);
					if (col.email) _push(`<div class="flex items-center space-x-2"><svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="${ssrRenderStyle({ color: unref(config).link_hover_color })}"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg><span>${ssrInterpolate(col.email)}</span></div>`);
					else _push(`<!---->`);
					if (col.address) _push(`<div class="flex items-center space-x-2"><svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="${ssrRenderStyle({ color: unref(config).link_hover_color })}"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg><span>${ssrInterpolate(col.address)}</span></div>`);
					else _push(`<!---->`);
					_push(`</div>`);
				} else _push(`<!---->`);
				if (col.type === "social") {
					_push(`<div>`);
					if (col.social_links?.length) {
						_push(`<div class="flex space-x-4 mb-4"><!--[-->`);
						ssrRenderList(col.social_links, (link) => {
							_push(`<a${ssrRenderAttr("href", link.url)} target="_blank" rel="noopener" style="${ssrRenderStyle({ color: unref(config).link_color })}" class="transition-colors hover:opacity-80">`);
							if (link.platform === "facebook") _push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>`);
							else if (link.platform === "twitter") _push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>`);
							else if (link.platform === "instagram") _push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>`);
							else if (link.platform === "youtube") _push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>`);
							else if (link.platform === "linkedin") _push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>`);
							else if (link.platform === "tiktok") _push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"></path></svg>`);
							else if (link.platform === "whatsapp") _push(`<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg>`);
							else _push(`<!---->`);
							_push(`</a>`);
						});
						_push(`<!--]--></div>`);
					} else _push(`<!---->`);
					if (col.show_newsletter) {
						_push(`<div>`);
						if (col.newsletter_title) _push(`<h5 class="text-sm font-semibold mb-2" style="${ssrRenderStyle({ color: unref(config).title_color })}">${ssrInterpolate(col.newsletter_title)}</h5>`);
						else _push(`<!---->`);
						_push(`<div class="flex"><input${ssrRenderAttr("value", unref(email))} type="email"${ssrRenderAttr("placeholder", col.newsletter_placeholder || "Tu email")} class="flex-1 px-3 py-2 text-sm outline-none" style="${ssrRenderStyle({
							backgroundColor: "rgba(255,255,255,0.05)",
							border: "1px solid rgba(255,255,255,0.1)",
							borderRadius: "4px 0 0 4px",
							color: unref(config).text_color
						})}"><button class="px-4 py-2 text-sm text-white font-medium" style="${ssrRenderStyle({
							backgroundColor: unref(config).link_hover_color,
							borderRadius: "0 4px 4px 0"
						})}">${ssrInterpolate(col.newsletter_button || "Suscribir")}</button></div></div>`);
					} else _push(`<!---->`);
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			});
			_push(`<!--]--></div>`);
			if (unref(config).show_copyright) _push(`<div class="text-center text-sm pt-6 mt-6" style="${ssrRenderStyle({
				borderTop: "1px solid rgba(255,255,255,0.1)",
				color: unref(config).link_color
			})}">${ssrInterpolate(unref(config).copyright_text || "© " + (/* @__PURE__ */ new Date()).getFullYear() + " Ferretería. Todos los derechos reservados.")}</div>`);
			else _push(`<!---->`);
			_push(`</div></footer>`);
		};
	}
});
//#endregion
//#region components/layout/StoreFooter.vue
var StoreFooter_exports = /* @__PURE__ */ __exportAll({ default: () => StoreFooter_default });
var _sfc_setup = StoreFooter_vue_vue_type_script_setup_true_lang_default.setup;
StoreFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/StoreFooter.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StoreFooter_default = Object.assign(StoreFooter_vue_vue_type_script_setup_true_lang_default, { __name: "StoreFooter" });

export { StoreFooter_exports as n, StoreFooter_default as t };
//# sourceMappingURL=StoreFooter-DKqh5T3l.mjs.map
