import { c as useApi, d as useCart, N as NuxtLink, a as useRouter } from '../virtual/entry.mjs';
import { t as StoreFooter_default } from './StoreFooter-DKqh5T3l.mjs';
import { t as StoreHeader_default } from './StoreHeader-WdPvirAf.mjs';
import { S as StoreBreadcrumb_default } from './StoreBreadcrumb--EotOvK3.mjs';
import { defineComponent, createVNode, resolveDynamicComponent, unref, computed, mergeProps, ref, reactive, withCtx, openBlock, createBlock, Fragment, renderList, toDisplayString, createCommentVNode, watch, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderVNode, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrRenderComponent, ssrRenderStyle, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderDynamicModel, ssrRenderTeleport } from 'vue/server-renderer';

//#region components/store/StoreIcon.vue?vue&type=script&setup=true&lang.ts
var StoreIcon_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreIcon",
	__ssrInlineRender: true,
	props: {
		name: {},
		class: { default: "w-6 h-6" }
	},
	setup(__props) {
		const props = __props;
		const FILL = {
			facebook: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
			instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z",
			twitter: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
			youtube: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
			linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z",
			whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z",
			star: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
		};
		const STROKE = {
			check: ["M20 6L9 17l-5-5"],
			"check-circle": [
				"M22 11.08V12a10 10 0 11-5.93-9.14",
				"M22 4L12 14.01",
				"M9 11l3 3"
			],
			info: [
				"M12 22a10 10 0 100-20 10 10 0 000 20z",
				"M12 16v-4",
				"M12 8h.01"
			],
			alert: [
				"M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z",
				"M12 9v4",
				"M12 17h.01"
			],
			"alert-circle": ["M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"],
			warning: ["M12 9v2", "M12 15h.01"],
			shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"],
			truck: [
				"M1 3h15v13H1z",
				"M16 8h4l3 3v5h-7V8z",
				"M5.5 18.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
				"M18.5 18.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
			],
			wrench: ["M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"],
			box: [
				"M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z",
				"M3.27 6.96L12 12.01l8.73-5.05",
				"M12 22.08V12"
			],
			tag: ["M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z", "M7 7h.01"],
			cart: [
				"M9 22a1 1 0 100-2 1 1 0 000 2z",
				"M20 22a1 1 0 100-2 1 1 0 000 2z",
				"M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"
			],
			clock: ["M12 22a10 10 0 100-20 10 10 0 000 20z", "M12 6v6l4 2"],
			phone: ["M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"],
			mail: ["M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z", "M22 6l-10 7L2 6"],
			pin: ["M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z", "M12 13a3 3 0 100-6 3 3 0 000 6z"],
			"arrow-right": ["M5 12h14", "M12 5l7 7-7 7"],
			"chevron-down": ["M6 9l6 6 6-6"],
			close: ["M18 6L6 18", "M6 6l12 12"],
			plus: ["M12 5v14", "M5 12h14"],
			user: ["M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2", "M12 11a4 4 0 100-8 4 4 0 000 8z"],
			search: ["M11 19a8 8 0 100-16 8 8 0 000 16z", "M21 21l-4.35-4.35"],
			menu: [
				"M3 12h18",
				"M3 6h18",
				"M3 18h18"
			],
			heart: ["M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"],
			gift: [
				"M20 12v10H4V12",
				"M2 7h20v5H2z",
				"M12 22V7",
				"M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7z",
				"M12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"
			],
			dollar: ["M12 1v22", "M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"],
			chat: ["M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"],
			eye: ["M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z", "M12 15a3 3 0 100-6 3 3 0 000 6z"],
			pencil: ["M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"],
			percent: [
				"M19 5L5 19",
				"M6.5 6.5a2 2 0 104 0 2 2 0 00-4 0z",
				"M14.5 15.5a2 2 0 104 0 2 2 0 00-4 0z"
			],
			target: [
				"M12 22a10 10 0 100-20 10 10 0 000 20z",
				"M12 18a6 6 0 100-12 6 6 0 000 12z",
				"M12 14a2 2 0 100-4 2 2 0 000 4z"
			],
			globe: [
				"M12 22a10 10 0 100-20 10 10 0 000 20z",
				"M2 12h20",
				"M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"
			],
			trend: ["M23 6l-9.5 9.5-5-5L1 18", "M17 6h6v6"],
			briefcase: ["M16 20V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v16", "M2 7h20v14H2z"],
			home: ["M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z", "M9 22V12h6v10"],
			fire: ["M12 22c5.52 0 10-4.48 10-10 0-2.76-1.12-5.26-2.93-7.07C18.5 6.5 17 7.5 16 9c0-2.5-1.5-4.5-4-5 0 2.5-1 4-2 5-1.5 1.5-3 3.5-3 6 0 1 .3 2 .9 2.8C6.3 20 8 22 12 22z"],
			download: [
				"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4",
				"M7 10l5 5 5-5",
				"M12 15V3"
			],
			sparkle: ["M12 3l1.9 5.8 5.8 1.9-5.8 1.9L12 18.4l-1.9-5.8-5.8-1.9 5.8-1.9z"],
			layers: [
				"M12 2l10 5-10 5L2 7z",
				"M2 17l10 5 10-5",
				"M2 12l10 5 10-5"
			],
			quote: ["M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z", "M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"],
			rocket: [
				"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z",
				"M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z",
				"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",
				"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"
			],
			award: ["M12 15a7 7 0 100-14 7 7 0 000 14z", "M8.21 13.89L7 23l5-3 5 3-1.21-9.12"]
		};
		const icon = computed(() => {
			const name = props.name;
			if (FILL[name]) return {
				fill: true,
				paths: [FILL[name]]
			};
			if (STROKE[name]) return {
				fill: false,
				paths: STROKE[name]
			};
			return {
				fill: false,
				paths: STROKE.info
			};
		});
		const paths = computed(() => icon.value.paths);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				class: props.class
			}, _attrs))}>`);
			if (unref(paths).length) {
				_push(`<!--[-->`);
				ssrRenderList(unref(paths), (d, index) => {
					_push(`<path${ssrRenderAttr("d", d)}></path>`);
				});
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</svg>`);
		};
	}
});
//#endregion
//#region components/store/StoreIcon.vue
var _sfc_setup$49 = StoreIcon_vue_vue_type_script_setup_true_lang_default.setup;
StoreIcon_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreIcon.vue");
	return _sfc_setup$49 ? _sfc_setup$49(props, ctx) : void 0;
};
var StoreIcon_default = Object.assign(StoreIcon_vue_vue_type_script_setup_true_lang_default, { __name: "StoreIcon" });
//#endregion
//#region components/store/StoreAccordion.vue?vue&type=script&setup=true&lang.ts
var StoreAccordion_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreAccordion",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const openItems = ref([0]);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}><!--[-->`);
			ssrRenderList(__props.config.items || [], (item, index) => {
				_push(`<div class="border border-gray-200 rounded-lg mb-2 overflow-hidden"><button class="w-full flex items-center justify-between px-4 py-3 text-left font-medium bg-gray-50 hover:bg-gray-100 transition-colors"><span>${ssrInterpolate(item.title || `Ítem ${index + 1}`)}</span>`);
				_push(ssrRenderComponent(_component_StoreIcon, {
					name: "chevron-down",
					class: ["w-5 h-5 transition-transform", unref(openItems).includes(index) ? "rotate-180" : ""]
				}, null, _parent));
				_push(`</button>`);
				if (unref(openItems).includes(index)) _push(`<div class="px-4 py-3 text-gray-600 text-sm">${ssrInterpolate(item.content)}</div>`);
				else _push(`<!---->`);
				_push(`</div>`);
			});
			_push(`<!--]--></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreAccordion.vue
var _sfc_setup$48 = StoreAccordion_vue_vue_type_script_setup_true_lang_default.setup;
StoreAccordion_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreAccordion.vue");
	return _sfc_setup$48 ? _sfc_setup$48(props, ctx) : void 0;
};
var StoreAccordion_default = Object.assign(StoreAccordion_vue_vue_type_script_setup_true_lang_default, { __name: "StoreAccordion" });
//#endregion
//#region components/store/StoreAlert.vue?vue&type=script&setup=true&lang.ts
var StoreAlert_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreAlert",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const visible = ref(true);
		const styles = computed(() => {
			const type = props.config.type || "info";
			const map = {
				info: {
					background: "bg-blue-50 border border-blue-200",
					text: "text-blue-800",
					icon: "info"
				},
				success: {
					background: "bg-green-50 border border-green-200",
					text: "text-green-800",
					icon: "check-circle"
				},
				warning: {
					background: "bg-amber-50 border border-amber-200",
					text: "text-amber-800",
					icon: "warning"
				},
				error: {
					background: "bg-red-50 border border-red-200",
					text: "text-red-800",
					icon: "alert"
				}
			};
			return map[type] || map.info;
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-4" }, _attrs))}>`);
			if (unref(visible)) {
				_push(`<div class="${ssrRenderClass([unref(styles).background, "flex items-start gap-3 rounded-lg px-4 py-3"])}">`);
				_push(ssrRenderComponent(_component_StoreIcon, {
					name: unref(styles).icon,
					class: ["w-5 h-5 mt-0.5 shrink-0", unref(styles).text]
				}, null, _parent));
				_push(`<div class="flex-grow">`);
				if (__props.config.title) _push(`<div class="${ssrRenderClass([unref(styles).text, "font-semibold"])}">${ssrInterpolate(__props.config.title)}</div>`);
				else _push(`<!---->`);
				_push(`<div class="${ssrRenderClass([unref(styles).text, __props.config.title ? "text-sm" : ""])}">${ssrInterpolate(__props.config.message || "Mensaje de alerta")}</div></div>`);
				if (__props.config.dismissible) {
					_push(`<button class="${ssrRenderClass([unref(styles).text, "shrink-0 opacity-70 hover:opacity-100"])}" aria-label="Cerrar">`);
					_push(ssrRenderComponent(_component_StoreIcon, {
						name: "close",
						class: "w-4 h-4"
					}, null, _parent));
					_push(`</button>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreAlert.vue
var _sfc_setup$47 = StoreAlert_vue_vue_type_script_setup_true_lang_default.setup;
StoreAlert_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreAlert.vue");
	return _sfc_setup$47 ? _sfc_setup$47(props, ctx) : void 0;
};
var StoreAlert_default = Object.assign(StoreAlert_vue_vue_type_script_setup_true_lang_default, { __name: "StoreAlert" });
//#endregion
//#region components/store/StoreAvatar.vue?vue&type=script&setup=true&lang.ts
var StoreAvatar_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreAvatar",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-4 flex justify-center" }, _attrs))}><div class="flex items-center justify-center overflow-hidden bg-orange-100 text-orange-700 font-semibold" style="${ssrRenderStyle({
				width: `${__props.config.size || 56}px`,
				height: `${__props.config.size || 56}px`,
				borderRadius: __props.config.shape === "circle" ? "50%" : __props.config.shape === "rounded" ? "12px" : "0"
			})}">`);
			if (__props.config.src) _push(`<img${ssrRenderAttr("src", __props.config.src)}${ssrRenderAttr("alt", __props.config.alt || "avatar")} class="w-full h-full object-cover">`);
			else _push(`<span>${ssrInterpolate(__props.config.initials || "AD")}</span>`);
			_push(`</div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreAvatar.vue
var _sfc_setup$46 = StoreAvatar_vue_vue_type_script_setup_true_lang_default.setup;
StoreAvatar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreAvatar.vue");
	return _sfc_setup$46 ? _sfc_setup$46(props, ctx) : void 0;
};
var StoreAvatar_default = Object.assign(StoreAvatar_vue_vue_type_script_setup_true_lang_default, { __name: "StoreAvatar" });
//#endregion
//#region components/store/StoreBadge.vue?vue&type=script&setup=true&lang.ts
var StoreBadge_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreBadge",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const positionClass = computed(() => {
			const position = props.config.position || "top-right";
			const map = {
				"top-left": "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
				"top-right": "top-0 right-0 translate-x-1/2 -translate-y-1/2",
				"bottom-left": "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
				"bottom-right": "bottom-0 right-0 translate-x-1/2 translate-y-1/2"
			};
			return map[position] || map["top-right"];
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-4" }, _attrs))}><div class="${ssrRenderClass([unref(positionClass), "relative inline-block"])}"><div class="bg-gray-100 rounded-lg flex items-center justify-center px-4 py-6 min-w-[96px]"><span class="text-sm text-gray-600 text-center">${ssrInterpolate(__props.config.content || "Contenido")}</span></div><span class="${ssrRenderClass([unref(positionClass), "absolute inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-medium text-white"])}">${ssrInterpolate(__props.config.text || "Nuevo")}</span></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreBadge.vue
var _sfc_setup$45 = StoreBadge_vue_vue_type_script_setup_true_lang_default.setup;
StoreBadge_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreBadge.vue");
	return _sfc_setup$45 ? _sfc_setup$45(props, ctx) : void 0;
};
var StoreBadge_default = Object.assign(StoreBadge_vue_vue_type_script_setup_true_lang_default, { __name: "StoreBadge" });
//#endregion
//#region components/store/StoreBanner.vue?vue&type=script&setup=true&lang.ts
var StoreBanner_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreBanner",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: "relative flex items-center justify-center overflow-hidden",
				style: {
					background: `url(${__props.config.image}) center/cover no-repeat`,
					minHeight: "300px"
				}
			}, _attrs))}><div class="absolute inset-0 bg-black/40"></div><div class="relative z-10 text-center text-white py-16 px-4">`);
			if (__props.config.title) _push(`<h2 class="text-3xl md:text-5xl font-bold mb-4">${ssrInterpolate(__props.config.title)}</h2>`);
			else _push(`<!---->`);
			if (__props.config.subtitle) _push(`<p class="text-lg md:text-xl mb-6">${ssrInterpolate(__props.config.subtitle)}</p>`);
			else _push(`<!---->`);
			if (__props.config.link) _push(ssrRenderComponent(_component_NuxtLink, {
				to: __props.config.link,
				class: "inline-block bg-orange-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Ver más `);
					else return [createTextVNode(" Ver más ")];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div></div>`);
		};
	}
});
//#endregion
//#region components/store/StoreBanner.vue
var _sfc_setup$44 = StoreBanner_vue_vue_type_script_setup_true_lang_default.setup;
StoreBanner_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreBanner.vue");
	return _sfc_setup$44 ? _sfc_setup$44(props, ctx) : void 0;
};
var StoreBanner_default = Object.assign(StoreBanner_vue_vue_type_script_setup_true_lang_default, { __name: "StoreBanner" });
//#endregion
//#region components/store/StoreBrands.vue?vue&type=script&setup=true&lang.ts
var StoreBrands_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreBrands",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		useApi();
		const brands = ref([]);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-12" }, _attrs))}>`);
			if (__props.config.title) _push(`<h2 class="text-2xl font-bold mb-8 text-center">${ssrInterpolate(__props.config.title)}</h2>`);
			else _push(`<!---->`);
			_push(`<div class="flex flex-wrap items-center justify-center gap-8"><!--[-->`);
			ssrRenderList(unref(brands), (brand) => {
				_push(ssrRenderComponent(_component_NuxtLink, {
					key: brand.id,
					to: `/products?brand=${brand.id}`,
					class: "grayscale hover:grayscale-0 transition-all duration-300"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<img${ssrRenderAttr("src", brand.logo || "https://placehold.co/150x60/e0e0e0/666?text=" + brand.name)}${ssrRenderAttr("alt", brand.name)} class="h-12 object-contain"${_scopeId}>`);
						else return [createVNode("img", {
							src: brand.logo || "https://placehold.co/150x60/e0e0e0/666?text=" + brand.name,
							alt: brand.name,
							class: "h-12 object-contain"
						}, null, 8, ["src", "alt"])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreBrands.vue
var _sfc_setup$43 = StoreBrands_vue_vue_type_script_setup_true_lang_default.setup;
StoreBrands_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreBrands.vue");
	return _sfc_setup$43 ? _sfc_setup$43(props, ctx) : void 0;
};
var StoreBrands_default = Object.assign(StoreBrands_vue_vue_type_script_setup_true_lang_default, { __name: "StoreBrands" });
//#endregion
//#region components/store/StoreButton.vue?vue&type=script&setup=true&lang.ts
var StoreButton_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreButton",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const sizeClass = computed(() => {
			return {
				small: "px-3 py-1.5 text-sm",
				medium: "px-6 py-2.5",
				large: "px-8 py-3.5 text-lg"
			}[props.config.size || "medium"] || "px-6 py-2.5";
		});
		const variantClass = computed(() => {
			const variant = props.config.variant || "primary";
			const map = {
				primary: "bg-orange-600 text-white hover:bg-orange-700",
				success: "bg-green-600 text-white hover:bg-green-700",
				info: "bg-blue-600 text-white hover:bg-blue-700",
				warning: "bg-amber-500 text-white hover:bg-amber-600",
				error: "bg-red-600 text-white hover:bg-red-700",
				dark: "bg-gray-900 text-white hover:bg-gray-800",
				outline: "border border-orange-600 text-orange-600 hover:bg-orange-50",
				text: "text-orange-600 hover:bg-orange-50"
			};
			return map[variant] || map.primary;
		});
		const isExternalLink = computed(() => {
			const action = props.config.action || "link";
			return [
				"whatsapp",
				"mailto",
				"tel"
			].includes(action) || /^https?:\/\//.test(props.config.link || "");
		});
		const linkHref = computed(() => {
			switch (props.config.action || "link") {
				case "whatsapp": return `https://wa.me/${props.config.whatsapp_number || ""}?text=${encodeURIComponent(props.config.message || "Hola!")}`;
				case "mailto": {
					const subject = encodeURIComponent(props.config.subject || "");
					return `mailto:${props.config.email || ""}?subject=${subject}`;
				}
				case "tel": return `tel:${props.config.phone || ""}`;
				case "scroll": return props.config.link || "#";
				default: return props.config.link || "#";
			}
		});
		const scrollStyle = computed(() => {
			if (props.config.action === "scroll") return { cursor: "pointer" };
			return {};
		});
		function handleAction() {
			if (props.config.action === "scroll" && props.config.link) (void 0).querySelector(props.config.link)?.scrollIntoView({ behavior: "smooth" });
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreIcon = StoreIcon_default;
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: ["max-w-7xl mx-auto px-4 py-6 flex", __props.config.block ? "w-full" : "justify-center"] }, _attrs))}>`);
			if (unref(isExternalLink)) {
				_push(`<a${ssrRenderAttr("href", unref(linkHref))} target="_blank" rel="noopener" class="${ssrRenderClass([[
					unref(sizeClass),
					unref(variantClass),
					__props.config.block ? "w-full justify-center" : ""
				], "inline-flex items-center gap-2 rounded-lg font-medium transition-colors"])}">`);
				if (__props.config.icon) _push(ssrRenderComponent(_component_StoreIcon, {
					name: __props.config.icon,
					class: "w-5 h-5"
				}, null, _parent));
				else _push(`<!---->`);
				_push(` ${ssrInterpolate(__props.config.text || "Click aquí")}</a>`);
			} else _push(ssrRenderComponent(_component_NuxtLink, {
				to: unref(linkHref) || "#",
				style: unref(scrollStyle),
				class: ["inline-flex items-center gap-2 rounded-lg font-medium transition-colors", [
					unref(sizeClass),
					unref(variantClass),
					__props.config.block ? "w-full justify-center" : ""
				]],
				onClick: handleAction
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (__props.config.icon) _push(ssrRenderComponent(_component_StoreIcon, {
							name: __props.config.icon,
							class: "w-5 h-5"
						}, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(` ${ssrInterpolate(__props.config.text || "Click aquí")}`);
					} else return [__props.config.icon ? (openBlock(), createBlock(_component_StoreIcon, {
						key: 0,
						name: __props.config.icon,
						class: "w-5 h-5"
					}, null, 8, ["name"])) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(__props.config.text || "Click aquí"), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreButton.vue
var _sfc_setup$42 = StoreButton_vue_vue_type_script_setup_true_lang_default.setup;
StoreButton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreButton.vue");
	return _sfc_setup$42 ? _sfc_setup$42(props, ctx) : void 0;
};
var StoreButton_default = Object.assign(StoreButton_vue_vue_type_script_setup_true_lang_default, { __name: "StoreButton" });
//#endregion
//#region components/store/StoreCarousel.vue?vue&type=script&setup=true&lang.ts
var visibleCount = 4;
var slideWidth = 280;
var StoreCarousel_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreCarousel",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		useApi();
		const currentSlide = ref(0);
		const loading = ref(true);
		const items = ref([]);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}>`);
			if (unref(loading)) {
				_push(`<div class="grid gap-4" style="${ssrRenderStyle({ gridTemplateColumns: `repeat(${visibleCount}, minmax(0, 1fr))` })}"><!--[-->`);
				ssrRenderList(visibleCount, (i) => {
					_push(`<div class="h-64 bg-gray-200 animate-pulse rounded-lg"></div>`);
				});
				_push(`<!--]--></div>`);
			} else if (unref(items).length) {
				_push(`<!--[--><div class="overflow-hidden"><div class="flex transition-transform duration-500 gap-4" style="${ssrRenderStyle({ transform: `translateX(-${unref(currentSlide) * slideWidth}px)` })}"><!--[-->`);
				ssrRenderList(unref(items), (item, idx) => {
					_push(`<div class="flex-shrink-0 bg-white rounded-lg shadow-sm p-4 overflow-hidden" style="${ssrRenderStyle({ width: "280px" })}"><img${ssrRenderAttr("src", item.image || "https://placehold.co/300x300/e0e0e0/666")}${ssrRenderAttr("alt", item.title || "")} class="w-full aspect-square object-cover rounded-lg mb-3">`);
					if (item.title) _push(`<h3 class="font-medium text-sm line-clamp-2">${ssrInterpolate(item.title)}</h3>`);
					else _push(`<!---->`);
					if (item.description) _push(`<p class="text-xs text-gray-500 mt-1 line-clamp-2">${ssrInterpolate(item.description)}</p>`);
					else _push(`<!---->`);
					if (item.link) _push(ssrRenderComponent(_component_NuxtLink, {
						to: item.link,
						class: "inline-block mt-2 text-orange-600 text-xs font-medium hover:underline"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(` Ver más `);
							else return [createTextVNode(" Ver más ")];
						}),
						_: 2
					}, _parent));
					else _push(`<!---->`);
					_push(`</div>`);
				});
				_push(`<!--]--></div></div>`);
				if (unref(items).length > visibleCount) _push(`<div class="flex justify-center space-x-2 mt-4"><button class="px-4 py-2 text-sm border rounded hover:bg-gray-100">Anterior</button><button class="px-4 py-2 text-sm border rounded hover:bg-gray-100">Siguiente</button></div>`);
				else _push(`<!---->`);
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreCarousel.vue
var _sfc_setup$41 = StoreCarousel_vue_vue_type_script_setup_true_lang_default.setup;
StoreCarousel_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreCarousel.vue");
	return _sfc_setup$41 ? _sfc_setup$41(props, ctx) : void 0;
};
var StoreCarousel_default = Object.assign(StoreCarousel_vue_vue_type_script_setup_true_lang_default, { __name: "StoreCarousel" });
//#endregion
//#region components/store/StoreCart.vue?vue&type=script&setup=true&lang.ts
var StoreCart_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreCart",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const { totalItems } = useCart();
		const count = computed(() => {
			return 0;
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8 flex justify-center" }, _attrs))}>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/cart",
				class: "relative inline-flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_StoreIcon, {
							name: "cart",
							class: "w-7 h-7"
						}, null, _parent, _scopeId));
						if (__props.config.show_count !== false) _push(`<span class="absolute -top-1 -right-2 bg-orange-600 text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center"${_scopeId}>${ssrInterpolate(unref(count))}</span>`);
						else _push(`<!---->`);
						if (__props.config.title) _push(`<span class="text-sm font-medium"${_scopeId}>${ssrInterpolate(__props.config.title)}</span>`);
						else _push(`<!---->`);
					} else return [
						createVNode(_component_StoreIcon, {
							name: "cart",
							class: "w-7 h-7"
						}),
						__props.config.show_count !== false ? (openBlock(), createBlock("span", {
							key: 0,
							class: "absolute -top-1 -right-2 bg-orange-600 text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center"
						}, toDisplayString(unref(count)), 1)) : createCommentVNode("", true),
						__props.config.title ? (openBlock(), createBlock("span", {
							key: 1,
							class: "text-sm font-medium"
						}, toDisplayString(__props.config.title), 1)) : createCommentVNode("", true)
					];
				}),
				_: 1
			}, _parent));
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreCart.vue
var _sfc_setup$40 = StoreCart_vue_vue_type_script_setup_true_lang_default.setup;
StoreCart_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreCart.vue");
	return _sfc_setup$40 ? _sfc_setup$40(props, ctx) : void 0;
};
var StoreCart_default = Object.assign(StoreCart_vue_vue_type_script_setup_true_lang_default, { __name: "StoreCart" });
//#endregion
//#region components/store/StoreCategories.vue?vue&type=script&setup=true&lang.ts
var StoreCategories_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreCategories",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		useApi();
		const categories = ref([]);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-12" }, _attrs))}>`);
			if (__props.config.title) _push(`<h2 class="text-2xl font-bold mb-8 text-center">${ssrInterpolate(__props.config.title)}</h2>`);
			else _push(`<!---->`);
			_push(`<div class="grid grid-cols-2 md:grid-cols-4 gap-4"><!--[-->`);
			ssrRenderList(unref(categories), (cat) => {
				_push(ssrRenderComponent(_component_NuxtLink, {
					key: cat.id,
					to: `/products?category=${cat.id}`,
					class: "group relative bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="aspect-square bg-gray-100"${_scopeId}><img${ssrRenderAttr("src", cat.image || "https://placehold.co/400x400/e0e0e0/666?text=" + cat.name)}${ssrRenderAttr("alt", cat.name)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"${_scopeId}></div><div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"${_scopeId}></div><div class="absolute bottom-0 left-0 right-0 p-4"${_scopeId}><h3 class="text-white font-semibold text-lg"${_scopeId}>${ssrInterpolate(cat.name)}</h3>`);
							if (cat.products_count !== void 0) _push(`<p class="text-white/80 text-sm"${_scopeId}>${ssrInterpolate(cat.products_count)} productos</p>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else return [
							createVNode("div", { class: "aspect-square bg-gray-100" }, [createVNode("img", {
								src: cat.image || "https://placehold.co/400x400/e0e0e0/666?text=" + cat.name,
								alt: cat.name,
								class: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
							}, null, 8, ["src", "alt"])]),
							createVNode("div", { class: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" }),
							createVNode("div", { class: "absolute bottom-0 left-0 right-0 p-4" }, [createVNode("h3", { class: "text-white font-semibold text-lg" }, toDisplayString(cat.name), 1), cat.products_count !== void 0 ? (openBlock(), createBlock("p", {
								key: 0,
								class: "text-white/80 text-sm"
							}, toDisplayString(cat.products_count) + " productos", 1)) : createCommentVNode("", true)])
						];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreCategories.vue
var _sfc_setup$39 = StoreCategories_vue_vue_type_script_setup_true_lang_default.setup;
StoreCategories_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreCategories.vue");
	return _sfc_setup$39 ? _sfc_setup$39(props, ctx) : void 0;
};
var StoreCategories_default = Object.assign(StoreCategories_vue_vue_type_script_setup_true_lang_default, { __name: "StoreCategories" });
//#endregion
//#region components/store/StoreChip.vue?vue&type=script&setup=true&lang.ts
var StoreChip_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreChip",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		ref(true);
		const colorClass = computed(() => {
			const color = props.config.color || "primary";
			const map = {
				primary: "bg-orange-100 text-orange-700",
				success: "bg-green-100 text-green-700",
				info: "bg-blue-100 text-blue-700",
				warning: "bg-amber-100 text-amber-700",
				error: "bg-red-100 text-red-700"
			};
			return map[color] || map.primary;
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-4 flex justify-center" }, _attrs))}><span class="${ssrRenderClass([unref(colorClass), "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium"])}">`);
			if (__props.config.icon) _push(ssrRenderComponent(_component_StoreIcon, {
				name: __props.config.icon,
				class: "w-4 h-4"
			}, null, _parent));
			else _push(`<!---->`);
			_push(` ${ssrInterpolate(__props.config.text || "Etiqueta")} `);
			if (__props.config.closable) {
				_push(`<button aria-label="Quitar" class="opacity-70 hover:opacity-100">`);
				_push(ssrRenderComponent(_component_StoreIcon, {
					name: "close",
					class: "w-3.5 h-3.5"
				}, null, _parent));
				_push(`</button>`);
			} else _push(`<!---->`);
			_push(`</span></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreChip.vue
var _sfc_setup$38 = StoreChip_vue_vue_type_script_setup_true_lang_default.setup;
StoreChip_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreChip.vue");
	return _sfc_setup$38 ? _sfc_setup$38(props, ctx) : void 0;
};
var StoreChip_default = Object.assign(StoreChip_vue_vue_type_script_setup_true_lang_default, { __name: "StoreChip" });
//#endregion
//#region components/store/StoreContactForm.vue?vue&type=script&setup=true&lang.ts
var StoreContactForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreContactForm",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		useApi();
		const fields = computed(() => props.config.fields?.length ? props.config.fields : [
			"name",
			"email",
			"message"
		]);
		const form = reactive({});
		const success = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-3xl mx-auto px-4 py-8" }, _attrs))}>`);
			if (__props.config.title) _push(`<h2 class="text-2xl font-bold mb-6">${ssrInterpolate(__props.config.title || "Contacto")}</h2>`);
			else _push(`<!---->`);
			if (unref(success)) _push(`<div class="bg-green-50 border border-green-200 text-green-800 rounded-lg px-4 py-3">${ssrInterpolate(__props.config.success_message || "Mensaje enviado correctamente")}</div>`);
			else {
				_push(`<form class="space-y-4"><!--[-->`);
				ssrRenderList(unref(fields), (field) => {
					_push(`<div><label class="block text-sm font-medium mb-1 capitalize">${ssrInterpolate(field)}</label>`);
					if (field === "message") _push(`<textarea required rows="4" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none">${ssrInterpolate(unref(form)[field])}</textarea>`);
					else _push(`<input${ssrRenderDynamicModel(field === "email" ? "email" : "text", unref(form)[field], null)}${ssrRenderAttr("type", field === "email" ? "email" : "text")} required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none">`);
					_push(`</div>`);
				});
				_push(`<!--]--><button type="submit" class="bg-orange-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-700 transition-colors"> Enviar mensaje </button></form>`);
			}
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreContactForm.vue
var _sfc_setup$37 = StoreContactForm_vue_vue_type_script_setup_true_lang_default.setup;
StoreContactForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreContactForm.vue");
	return _sfc_setup$37 ? _sfc_setup$37(props, ctx) : void 0;
};
var StoreContactForm_default = Object.assign(StoreContactForm_vue_vue_type_script_setup_true_lang_default, { __name: "StoreContactForm" });
//#endregion
//#region components/store/StoreCookieBanner.vue?vue&type=script&setup=true&lang.ts
var StoreCookieBanner_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreCookieBanner",
	__ssrInlineRender: true,
	props: { config: { default: () => ({}) } },
	setup(__props) {
		const showBanner = ref(false);
		ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			if (showBanner.value) ssrRenderTeleport(_push, (_push) => {
				_push(`<div class="fixed bottom-0 left-0 right-0 z-50"><div class="mx-auto max-w-5xl px-4 pb-4 pt-2 sm:px-6 lg:px-8"><div class="max-h-[70vh] overflow-y-auto rounded-t-xl bg-white p-5 shadow-lg md:max-h-[30rem]">`);
				if (__props.config?.title) _push(`<h3 class="mb-1 text-lg font-bold text-gray-900">${ssrInterpolate(__props.config.title)}</h3>`);
				else _push(`<!---->`);
				if (__props.config?.text) _push(`<p class="mb-4 text-sm text-gray-600">${ssrInterpolate(__props.config.text)}</p>`);
				else _push(`<!---->`);
				_push(`<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3"><button class="w-full rounded-lg border border-gray-300 px-5 py-2.5 font-medium text-gray-700 transition hover:bg-gray-50 sm:w-auto"> Rechazar </button><button class="w-full rounded-lg bg-orange-600 px-5 py-2.5 font-semibold text-white transition hover:bg-orange-700 sm:w-auto"> Aceptar </button></div></div></div></div>`);
			}, "body", false, _parent);
			else _push(`<!---->`);
		};
	}
});
//#endregion
//#region components/store/StoreCookieBanner.vue
var _sfc_setup$36 = StoreCookieBanner_vue_vue_type_script_setup_true_lang_default.setup;
StoreCookieBanner_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreCookieBanner.vue");
	return _sfc_setup$36 ? _sfc_setup$36(props, ctx) : void 0;
};
var StoreCookieBanner_default = Object.assign(StoreCookieBanner_vue_vue_type_script_setup_true_lang_default, { __name: "StoreCookieBanner" });
//#endregion
//#region components/store/StoreCounter.vue?vue&type=script&setup=true&lang.ts
var StoreCounter_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreCounter",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		ref(null);
		const label = computed(() => `${props.config.prefix || ""}${props.config.end || 0}${props.config.suffix || ""} ${props.config.label || ""}`);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8 text-center" }, _attrs))}><div class="text-4xl md:text-5xl font-bold text-orange-600"${ssrRenderAttr("aria-label", unref(label))}>${ssrInterpolate(__props.config.prefix || "")}<span>${ssrInterpolate(__props.config.start || 0)}</span>${ssrInterpolate(__props.config.suffix || "")}</div>`);
			if (__props.config.label) _push(`<div class="mt-2 text-gray-500">${ssrInterpolate(__props.config.label)}</div>`);
			else _push(`<!---->`);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreCounter.vue
var _sfc_setup$35 = StoreCounter_vue_vue_type_script_setup_true_lang_default.setup;
StoreCounter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreCounter.vue");
	return _sfc_setup$35 ? _sfc_setup$35(props, ctx) : void 0;
};
var StoreCounter_default = Object.assign(StoreCounter_vue_vue_type_script_setup_true_lang_default, { __name: "StoreCounter" });
//#endregion
//#region components/store/StoreCountdown.vue?vue&type=script&setup=true&lang.ts
var StoreCountdown_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreCountdown",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const remaining = ref(0);
		const units = computed(() => {
			const ms = Math.max(0, remaining.value);
			const days = Math.floor(ms / 864e5);
			const hours = Math.floor(ms % 864e5 / 36e5);
			const minutes = Math.floor(ms % 36e5 / 6e4);
			const seconds = Math.floor(ms % 6e4 / 1e3);
			const pad = (n) => String(n).padStart(2, "0");
			const result = [];
			if (props.config.show_days !== false) result.push({
				label: "Días",
				value: String(days)
			});
			if (props.config.show_hours !== false) result.push({
				label: "Horas",
				value: pad(hours)
			});
			if (props.config.show_minutes !== false) result.push({
				label: "Min",
				value: pad(minutes)
			});
			if (props.config.show_seconds !== false) result.push({
				label: "Seg",
				value: pad(seconds)
			});
			return result;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8 text-center" }, _attrs))}>`);
			if (__props.config.title) _push(`<h2 class="text-2xl font-bold mb-6">${ssrInterpolate(__props.config.title)}</h2>`);
			else _push(`<!---->`);
			_push(`<div class="flex justify-center gap-3"><!--[-->`);
			ssrRenderList(unref(units), (unit) => {
				_push(`<div class="bg-orange-600 text-white rounded-xl px-5 py-4 min-w-[72px]"><div class="text-3xl md:text-4xl font-bold">${ssrInterpolate(unit.value)}</div><div class="text-xs mt-1 uppercase tracking-wider">${ssrInterpolate(unit.label)}</div></div>`);
			});
			_push(`<!--]--></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreCountdown.vue
var _sfc_setup$34 = StoreCountdown_vue_vue_type_script_setup_true_lang_default.setup;
StoreCountdown_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreCountdown.vue");
	return _sfc_setup$34 ? _sfc_setup$34(props, ctx) : void 0;
};
var StoreCountdown_default = Object.assign(StoreCountdown_vue_vue_type_script_setup_true_lang_default, { __name: "StoreCountdown" });
//#endregion
//#region components/store/StoreFeatures.vue?vue&type=script&setup=true&lang.ts
var StoreFeatures_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreFeatures",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const items = computed(() => props.config.items || []);
		const gridClass = computed(() => {
			return {
				1: "grid-cols-1",
				2: "grid-cols-1 md:grid-cols-2",
				3: "grid-cols-1 md:grid-cols-3",
				4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
				5: "grid-cols-1 md:grid-cols-3 lg:grid-cols-5",
				6: "grid-cols-1 md:grid-cols-3 lg:grid-cols-6"
			}[props.config.columns || 3] || "grid-cols-1 md:grid-cols-3";
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-12" }, _attrs))}><div class="${ssrRenderClass([unref(gridClass), "grid gap-8"])}"><!--[-->`);
			ssrRenderList(unref(items), (item, index) => {
				_push(`<div class="text-center"><div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">`);
				_push(ssrRenderComponent(_component_StoreIcon, {
					name: item.icon || "sparkle",
					class: "w-8 h-8"
				}, null, _parent));
				_push(`</div><h3 class="font-semibold text-gray-900">${ssrInterpolate(item.title)}</h3><p class="mt-1 text-sm text-gray-500">${ssrInterpolate(item.description)}</p></div>`);
			});
			_push(`<!--]--></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreFeatures.vue
var _sfc_setup$33 = StoreFeatures_vue_vue_type_script_setup_true_lang_default.setup;
StoreFeatures_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreFeatures.vue");
	return _sfc_setup$33 ? _sfc_setup$33(props, ctx) : void 0;
};
var StoreFeatures_default = Object.assign(StoreFeatures_vue_vue_type_script_setup_true_lang_default, { __name: "StoreFeatures" });
//#endregion
//#region components/store/StoreForm.vue?vue&type=script&setup=true&lang.ts
var StoreForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreForm",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		useApi();
		const values = reactive({});
		const success = ref(false);
		const error = ref("");
		const submitting = ref(false);
		const FIELDS = props.config.fields || [];
		for (const field of FIELDS) if (field.type === "checkbox" || field.type === "switch") values[field.name] = false;
		else if (field.name) values[field.name] = "";
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-3xl mx-auto px-4 py-8" }, _attrs))}>`);
			if (__props.config.title) _push(`<h2 class="text-2xl font-bold mb-6">${ssrInterpolate(__props.config.title)}</h2>`);
			else _push(`<!---->`);
			if (unref(success)) _push(`<div class="bg-green-50 border border-green-200 text-green-800 rounded-lg px-4 py-3 mb-4">${ssrInterpolate(__props.config.success_message || "Gracias por tu mensaje")}</div>`);
			else _push(`<!---->`);
			if (unref(error)) _push(`<div class="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3 mb-4">${ssrInterpolate(unref(error))}</div>`);
			else {
				_push(`<form class="space-y-4"><!--[-->`);
				ssrRenderList(__props.config.fields || [], (field, index) => {
					_push(`<div><label class="block text-sm font-medium mb-1">${ssrInterpolate(field.label)} `);
					if (field.required) _push(`<span class="text-red-600">*</span>`);
					else _push(`<!---->`);
					_push(`</label>`);
					if (field.type === "textarea") _push(`<textarea${ssrRenderAttr("placeholder", field.placeholder)}${ssrIncludeBooleanAttr(field.required) ? " required" : ""} rows="4" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none">${ssrInterpolate(unref(values)[field.name])}</textarea>`);
					else if (field.type === "select") {
						_push(`<select${ssrIncludeBooleanAttr(field.required) ? " required" : ""} class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-white"><option value="" disabled${ssrIncludeBooleanAttr(Array.isArray(unref(values)[field.name]) ? ssrLooseContain(unref(values)[field.name], "") : ssrLooseEqual(unref(values)[field.name], "")) ? " selected" : ""}>Selecciona...</option><!--[-->`);
						ssrRenderList(field.options || [], (option) => {
							_push(`<option${ssrRenderAttr("value", option)}${ssrIncludeBooleanAttr(Array.isArray(unref(values)[field.name]) ? ssrLooseContain(unref(values)[field.name], option) : ssrLooseEqual(unref(values)[field.name], option)) ? " selected" : ""}>${ssrInterpolate(option)}</option>`);
						});
						_push(`<!--]--></select>`);
					} else if (field.type === "checkbox") _push(`<div class="flex items-center gap-2"><input${ssrIncludeBooleanAttr(Array.isArray(unref(values)[field.name]) ? ssrLooseContain(unref(values)[field.name], null) : unref(values)[field.name]) ? " checked" : ""} type="checkbox"${ssrIncludeBooleanAttr(field.required) ? " required" : ""} class="w-4 h-4 accent-orange-600"><span class="text-sm">${ssrInterpolate(field.placeholder || field.label)}</span></div>`);
					else if (field.type === "switch") _push(`<label class="flex items-center gap-2 cursor-pointer"><input${ssrIncludeBooleanAttr(Array.isArray(unref(values)[field.name]) ? ssrLooseContain(unref(values)[field.name], null) : unref(values)[field.name]) ? " checked" : ""} type="checkbox" class="w-4 h-4 accent-orange-600"><span class="text-sm">${ssrInterpolate(field.placeholder || field.label)}</span></label>`);
					else if (field.type === "radio") {
						_push(`<div class="space-y-1"><!--[-->`);
						ssrRenderList(field.options || [], (option) => {
							_push(`<label class="flex items-center gap-2 cursor-pointer"><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(values)[field.name], option)) ? " checked" : ""} type="radio"${ssrRenderAttr("name", field.name)}${ssrRenderAttr("value", option)}${ssrIncludeBooleanAttr(field.required) ? " required" : ""} class="accent-orange-600"><span class="text-sm">${ssrInterpolate(option)}</span></label>`);
						});
						_push(`<!--]--></div>`);
					} else _push(`<input${ssrRenderDynamicModel(field.type || "text", unref(values)[field.name], null)}${ssrRenderAttr("type", field.type || "text")}${ssrRenderAttr("placeholder", field.placeholder)}${ssrIncludeBooleanAttr(field.required) ? " required" : ""} class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none">`);
					_push(`</div>`);
				});
				_push(`<!--]--><button type="submit"${ssrIncludeBooleanAttr(unref(submitting)) ? " disabled" : ""} class="bg-orange-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:opacity-50">${ssrInterpolate(unref(submitting) ? "Enviando..." : __props.config.submit_text || "Enviar")}</button></form>`);
			}
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreForm.vue
var _sfc_setup$32 = StoreForm_vue_vue_type_script_setup_true_lang_default.setup;
StoreForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreForm.vue");
	return _sfc_setup$32 ? _sfc_setup$32(props, ctx) : void 0;
};
var StoreForm_default = Object.assign(StoreForm_vue_vue_type_script_setup_true_lang_default, { __name: "StoreForm" });
//#endregion
//#region components/store/StoreGallery.vue?vue&type=script&setup=true&lang.ts
var StoreGallery_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreGallery",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const images = computed(() => props.config.images || []);
		const lightboxOpen = ref(false);
		const lightboxIndex = ref(0);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}><div class="grid gap-4" style="${ssrRenderStyle({ gridTemplateColumns: `repeat(${__props.config.columns || 3}, 1fr)` })}"><!--[-->`);
			ssrRenderList(unref(images), (img, idx) => {
				_push(`<div class="aspect-square bg-gray-100 rounded-lg overflow-hidden"><img${ssrRenderAttr("src", img)}${ssrRenderAttr("alt", "Galería " + (idx + 1))} class="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"></div>`);
			});
			_push(`<!--]--></div>`);
			if (unref(lightboxOpen)) _push(`<div class="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"><img${ssrRenderAttr("src", unref(images)[unref(lightboxIndex)])} alt="" class="max-w-[90vw] max-h-[90vh] object-contain"><button class="absolute top-4 right-4 text-white text-2xl">×</button></div>`);
			else _push(`<!---->`);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreGallery.vue
var _sfc_setup$31 = StoreGallery_vue_vue_type_script_setup_true_lang_default.setup;
StoreGallery_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreGallery.vue");
	return _sfc_setup$31 ? _sfc_setup$31(props, ctx) : void 0;
};
var StoreGallery_default = Object.assign(StoreGallery_vue_vue_type_script_setup_true_lang_default, { __name: "StoreGallery" });
//#endregion
//#region components/store/StoreGoogleMaps.vue?vue&type=script&setup=true&lang.ts
var StoreGoogleMaps_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreGoogleMaps",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}><div class="bg-gray-100 rounded-lg overflow-hidden" style="${ssrRenderStyle({ "height": "400px" })}"><iframe width="100%" height="100%" frameborder="0" style="${ssrRenderStyle({ "border": "0" })}"${ssrRenderAttr("src", `https://maps.google.com/maps?q=${encodeURIComponent(__props.config.address || "Ciudad de México")}&z=${__props.config.zoom || 15}&output=embed`)} allowfullscreen loading="lazy"></iframe></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreGoogleMaps.vue
var _sfc_setup$30 = StoreGoogleMaps_vue_vue_type_script_setup_true_lang_default.setup;
StoreGoogleMaps_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreGoogleMaps.vue");
	return _sfc_setup$30 ? _sfc_setup$30(props, ctx) : void 0;
};
var StoreGoogleMaps_default = Object.assign(StoreGoogleMaps_vue_vue_type_script_setup_true_lang_default, { __name: "StoreGoogleMaps" });
//#endregion
//#region components/store/StoreHtml.vue?vue&type=script&setup=true&lang.ts
var StoreHtml_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreHtml",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}><div>${__props.config.content ?? ""}</div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreHtml.vue
var _sfc_setup$29 = StoreHtml_vue_vue_type_script_setup_true_lang_default.setup;
StoreHtml_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreHtml.vue");
	return _sfc_setup$29 ? _sfc_setup$29(props, ctx) : void 0;
};
var StoreHtml_default = Object.assign(StoreHtml_vue_vue_type_script_setup_true_lang_default, { __name: "StoreHtml" });
//#endregion
//#region components/store/StoreImage.vue?vue&type=script&setup=true&lang.ts
var StoreImage_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreImage",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8 flex justify-center" }, _attrs))}><img${ssrRenderAttr("src", __props.config.src || "https://placehold.co/800x400/e0e0e0/666?text=Imagen")}${ssrRenderAttr("alt", __props.config.alt || "")} style="${ssrRenderStyle({
				width: __props.config.width || "100%",
				maxWidth: "100%"
			})}" class="rounded-lg"></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreImage.vue
var _sfc_setup$28 = StoreImage_vue_vue_type_script_setup_true_lang_default.setup;
StoreImage_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreImage.vue");
	return _sfc_setup$28 ? _sfc_setup$28(props, ctx) : void 0;
};
var StoreImage_default = Object.assign(StoreImage_vue_vue_type_script_setup_true_lang_default, { __name: "StoreImage" });
//#endregion
//#region components/store/StoreList.vue?vue&type=script&setup=true&lang.ts
var StoreList_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreList",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}>`);
			ssrRenderVNode(_push, createVNode(resolveDynamicComponent(__props.config.ordered ? "ol" : "ul"), { class: [__props.config.dense ? "space-y-0" : "space-y-2"] }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<!--[-->`);
						ssrRenderList(__props.config.items || [], (item, index) => {
							_push(`<li class="${ssrRenderClass([__props.config.divided && index < (__props.config.items?.length || 0) - 1 ? "border-b border-gray-100 pb-2" : "", "flex items-center gap-2 text-gray-700"])}"${_scopeId}>`);
							if (item.icon && !__props.config.ordered) _push(ssrRenderComponent(_component_StoreIcon, {
								name: item.icon,
								class: "w-4 h-4 text-orange-600 shrink-0"
							}, null, _parent, _scopeId));
							else if (__props.config.ordered) _push(`<span class="font-semibold text-orange-600 w-5"${_scopeId}>${ssrInterpolate(index + 1)}. </span>`);
							else _push(`<!---->`);
							_push(`<span${_scopeId}>${ssrInterpolate(item.text || `Elemento ${index + 1}`)}</span></li>`);
						});
						_push(`<!--]-->`);
					} else return [(openBlock(true), createBlock(Fragment, null, renderList(__props.config.items || [], (item, index) => {
						return openBlock(), createBlock("li", {
							key: index,
							class: ["flex items-center gap-2 text-gray-700", __props.config.divided && index < (__props.config.items?.length || 0) - 1 ? "border-b border-gray-100 pb-2" : ""]
						}, [item.icon && !__props.config.ordered ? (openBlock(), createBlock(_component_StoreIcon, {
							key: 0,
							name: item.icon,
							class: "w-4 h-4 text-orange-600 shrink-0"
						}, null, 8, ["name"])) : __props.config.ordered ? (openBlock(), createBlock("span", {
							key: 1,
							class: "font-semibold text-orange-600 w-5"
						}, toDisplayString(index + 1) + ". ", 1)) : createCommentVNode("", true), createVNode("span", null, toDisplayString(item.text || `Elemento ${index + 1}`), 1)], 2);
					}), 128))];
				}),
				_: 1
			}), _parent);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreList.vue
var _sfc_setup$27 = StoreList_vue_vue_type_script_setup_true_lang_default.setup;
StoreList_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreList.vue");
	return _sfc_setup$27 ? _sfc_setup$27(props, ctx) : void 0;
};
var StoreList_default = Object.assign(StoreList_vue_vue_type_script_setup_true_lang_default, { __name: "StoreList" });
//#endregion
//#region components/store/StoreLogos.vue?vue&type=script&setup=true&lang.ts
var StoreLogos_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreLogos",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const items = computed(() => props.config.items || []);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}><div class="flex flex-wrap items-center justify-center gap-8"><!--[-->`);
			ssrRenderList(unref(items), (item, index) => {
				_push(`<!--[-->`);
				if (item.url) _push(`<img${ssrRenderAttr("src", item.url)}${ssrRenderAttr("alt", item.name || `Logo ${index + 1}`)} class="h-10 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">`);
				else _push(`<div class="text-lg font-bold text-gray-300">${ssrInterpolate(item.name || `Logo ${index + 1}`)}</div>`);
				_push(`<!--]-->`);
			});
			_push(`<!--]--></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreLogos.vue
var _sfc_setup$26 = StoreLogos_vue_vue_type_script_setup_true_lang_default.setup;
StoreLogos_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreLogos.vue");
	return _sfc_setup$26 ? _sfc_setup$26(props, ctx) : void 0;
};
var StoreLogos_default = Object.assign(StoreLogos_vue_vue_type_script_setup_true_lang_default, { __name: "StoreLogos" });
//#endregion
//#region components/store/StoreNews.vue?vue&type=script&setup=true&lang.ts
var StoreNews_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreNews",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		useApi();
		const limit = computed(() => props.config.limit || 3);
		const posts = ref([]);
		const loading = ref(true);
		function formatDate(date) {
			if (!date) return "";
			return new Date(date).toLocaleDateString("es-MX", {
				day: "numeric",
				month: "long",
				year: "numeric"
			});
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-12" }, _attrs))}>`);
			if (__props.config.title) _push(`<h2 class="text-2xl font-bold mb-8">${ssrInterpolate(__props.config.title)}</h2>`);
			else _push(`<!---->`);
			if (unref(loading)) {
				_push(`<div class="grid grid-cols-1 md:grid-cols-3 gap-6"><!--[-->`);
				ssrRenderList(unref(limit), (i) => {
					_push(`<div class="h-72 bg-gray-200 animate-pulse rounded-lg"></div>`);
				});
				_push(`<!--]--></div>`);
			} else if (unref(posts).length) {
				_push(`<div class="grid grid-cols-1 md:grid-cols-3 gap-6"><!--[-->`);
				ssrRenderList(unref(posts), (post) => {
					_push(`<article class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group"><div class="h-48 bg-gray-200 overflow-hidden"><img${ssrRenderAttr("src", post.featured_image || "https://placehold.co/600x400/e0e0e0/666?text=Blog")}${ssrRenderAttr("alt", post.title)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"></div><div class="p-4"><p class="text-xs text-gray-500 mb-2">${ssrInterpolate(formatDate(post.published_at))}</p><h3 class="font-semibold mb-2 line-clamp-2 group-hover:text-orange-600">${ssrInterpolate(post.title)}</h3>`);
					if (post.excerpt) _push(`<p class="text-sm text-gray-600 line-clamp-3">${ssrInterpolate(post.excerpt)}</p>`);
					else _push(`<!---->`);
					_push(`</div></article>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<div class="text-center text-gray-500 py-8"> Aún no hay publicaciones. </div>`);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreNews.vue
var _sfc_setup$25 = StoreNews_vue_vue_type_script_setup_true_lang_default.setup;
StoreNews_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreNews.vue");
	return _sfc_setup$25 ? _sfc_setup$25(props, ctx) : void 0;
};
var StoreNews_default = Object.assign(StoreNews_vue_vue_type_script_setup_true_lang_default, { __name: "StoreNews" });
//#endregion
//#region components/store/StoreNewsletter.vue?vue&type=script&setup=true&lang.ts
var StoreNewsletter_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreNewsletter",
	__ssrInlineRender: true,
	props: {
		config: { default: () => ({}) },
		title: { default: "Suscríbete a nuestro newsletter" },
		text: { default: "Recibe las últimas novedades y ofertas exclusivas directamente en tu correo." },
		placeholder: { default: "Tu correo electrónico" }
	},
	setup(__props) {
		useApi();
		const email = ref("");
		const loading = ref(false);
		const success = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "bg-orange-600 py-12 md:py-16" }, _attrs))}><div class="mx-auto max-w-3xl px-4 text-center">`);
			if (__props.title) _push(`<h2 class="mb-2 text-2xl font-bold text-white md:text-3xl">${ssrInterpolate(__props.title)}</h2>`);
			else _push(`<!---->`);
			if (__props.text) _push(`<p class="mb-6 text-orange-100 md:text-lg">${ssrInterpolate(__props.text)}</p>`);
			else _push(`<!---->`);
			if (!success.value) {
				_push(`<form class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"><input${ssrRenderAttr("value", email.value)} type="email"${ssrRenderAttr("placeholder", __props.placeholder)} required class="w-full rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-300 sm:max-w-xs"><button type="submit"${ssrIncludeBooleanAttr(loading.value) ? " disabled" : ""} class="flex w-full items-center justify-center rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto">`);
				if (loading.value) _push(`<svg class="mr-2 h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>`);
				else _push(`<!---->`);
				_push(` ${ssrInterpolate(loading.value ? "Enviando..." : "Suscribirse")}</button></form>`);
			} else _push(`<div class="inline-flex items-center gap-2 rounded-lg bg-orange-50 px-4 py-3 text-green-800"><svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg><span class="font-medium">¡Gracias por suscribirte!</span></div>`);
			_push(`</div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreNewsletter.vue
var _sfc_setup$24 = StoreNewsletter_vue_vue_type_script_setup_true_lang_default.setup;
StoreNewsletter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreNewsletter.vue");
	return _sfc_setup$24 ? _sfc_setup$24(props, ctx) : void 0;
};
var StoreNewsletter_default = Object.assign(StoreNewsletter_vue_vue_type_script_setup_true_lang_default, { __name: "StoreNewsletter" });
//#endregion
//#region components/store/StorePagination.vue?vue&type=script&setup=true&lang.ts
var StorePagination_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StorePagination",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const page = ref(props.config.current || 1);
		const total = computed(() => Math.max(1, Math.ceil((props.config.total || 0) / (props.config.page_size || 10))));
		const visiblePages = computed(() => {
			const range = [];
			const start = Math.max(1, page.value - 2);
			const end = Math.min(total.value, start + 4);
			for (let i = start; i <= end; i++) range.push(i);
			return range;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8 flex justify-center" }, _attrs))}><nav class="flex items-center gap-1"><button class="${ssrRenderClass([unref(page) === 1 ? "text-gray-300" : "text-gray-600 hover:bg-gray-100", "px-3 py-1.5 rounded-lg text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"])}"${ssrIncludeBooleanAttr(unref(page) === 1) ? " disabled" : ""} aria-label="Anterior"> ‹ </button><!--[-->`);
			ssrRenderList(unref(visiblePages), (p) => {
				_push(`<button class="${ssrRenderClass([p === unref(page) ? "bg-orange-600 text-white" : "text-gray-600 hover:bg-gray-100", "px-3 py-1.5 rounded-lg text-sm transition-colors"])}">${ssrInterpolate(p)}</button>`);
			});
			_push(`<!--]--><button class="${ssrRenderClass([unref(page) === unref(total) ? "text-gray-300" : "text-gray-600 hover:bg-gray-100", "px-3 py-1.5 rounded-lg text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"])}"${ssrIncludeBooleanAttr(unref(page) === unref(total)) ? " disabled" : ""} aria-label="Siguiente"> › </button></nav></section>`);
		};
	}
});
//#endregion
//#region components/store/StorePagination.vue
var _sfc_setup$23 = StorePagination_vue_vue_type_script_setup_true_lang_default.setup;
StorePagination_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StorePagination.vue");
	return _sfc_setup$23 ? _sfc_setup$23(props, ctx) : void 0;
};
var StorePagination_default = Object.assign(StorePagination_vue_vue_type_script_setup_true_lang_default, { __name: "StorePagination" });
//#endregion
//#region components/store/StorePopup.vue?vue&type=script&setup=true&lang.ts
var StorePopup_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StorePopup",
	__ssrInlineRender: true,
	props: {
		config: { default: () => ({}) },
		dismissKey: { default: "popup_dismissed" }
	},
	setup(__props) {
		const props = __props;
		computed(() => `${props.dismissKey}_popup_dismissed`);
		const showPopup = ref(false);
		ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				if (showPopup.value) {
					_push(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"><div class="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"><button class="absolute right-4 top-4 text-gray-400 hover:text-gray-600"><svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg></button>`);
					if (__props.config?.image) _push(`<div class="mb-4 overflow-hidden rounded-lg"><img${ssrRenderAttr("src", __props.config.image)} alt="Promoción" class="h-48 w-full object-cover"></div>`);
					else _push(`<!---->`);
					if (__props.config?.title) _push(`<h3 class="mb-2 text-xl font-bold text-gray-900">${ssrInterpolate(__props.config.title)}</h3>`);
					else _push(`<!---->`);
					if (__props.config?.body) _push(`<p class="mb-6 text-gray-600">${ssrInterpolate(__props.config.body)}</p>`);
					else _push(`<!---->`);
					if (__props.config?.cta_url) _push(`<a${ssrRenderAttr("href", __props.config.cta_url)} target="_blank" class="flex w-full items-center justify-center rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white transition hover:bg-orange-700">${ssrInterpolate(__props.config.cta_text || "Ver más")}</a>`);
					else _push(`<button class="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-600 transition hover:bg-gray-50"> Cerrar </button>`);
					_push(`</div></div>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
});
//#endregion
//#region components/store/StorePopup.vue
var _sfc_setup$22 = StorePopup_vue_vue_type_script_setup_true_lang_default.setup;
StorePopup_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StorePopup.vue");
	return _sfc_setup$22 ? _sfc_setup$22(props, ctx) : void 0;
};
var StorePopup_default = Object.assign(StorePopup_vue_vue_type_script_setup_true_lang_default, { __name: "StorePopup" });
//#endregion
//#region components/store/StorePricing.vue?vue&type=script&setup=true&lang.ts
var StorePricing_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StorePricing",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const plans = computed(() => props.config.plans || []);
		const currency = computed(() => props.config.currency || "$");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-12" }, _attrs))}><div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
			ssrRenderList(unref(plans), (plan, index) => {
				_push(`<div class="${ssrRenderClass([plan.highlighted ? "bg-orange-600 text-white shadow-xl scale-[1.02]" : "bg-white border border-gray-200 text-gray-900", "rounded-2xl p-8 flex flex-col"])}"><h3 class="text-lg font-semibold">${ssrInterpolate(plan.name)}</h3><div class="mt-4 flex items-end gap-1"><span class="text-4xl font-bold">${ssrInterpolate(unref(currency))}${ssrInterpolate(plan.price)}</span>`);
				if (plan.period) _push(`<span class="mb-1 text-sm opacity-70">/${ssrInterpolate(plan.period)}</span>`);
				else _push(`<!---->`);
				_push(`</div><ul class="mt-6 space-y-2 flex-grow"><!--[-->`);
				ssrRenderList(plan.features || [], (feature, fi) => {
					_push(`<li class="flex items-center gap-2 text-sm">`);
					_push(ssrRenderComponent(_component_StoreIcon, {
						name: "check",
						class: ["w-4 h-4 shrink-0", plan.highlighted ? "text-white" : "text-orange-600"]
					}, null, _parent));
					_push(` ${ssrInterpolate(feature)}</li>`);
				});
				_push(`<!--]--></ul><button class="${ssrRenderClass([plan.highlighted ? "bg-white text-orange-700 hover:bg-orange-50" : "bg-orange-600 text-white hover:bg-orange-700", "mt-8 px-6 py-2.5 rounded-lg font-medium transition-colors"])}">${ssrInterpolate(plan.button_text || "Elegir")}</button></div>`);
			});
			_push(`<!--]--></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StorePricing.vue
var _sfc_setup$21 = StorePricing_vue_vue_type_script_setup_true_lang_default.setup;
StorePricing_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StorePricing.vue");
	return _sfc_setup$21 ? _sfc_setup$21(props, ctx) : void 0;
};
var StorePricing_default = Object.assign(StorePricing_vue_vue_type_script_setup_true_lang_default, { __name: "StorePricing" });
//#endregion
//#region components/store/StoreProducts.vue?vue&type=script&setup=true&lang.ts
var StoreProducts_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreProducts",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		useApi();
		const products = ref([]);
		const cardConfig = ref({
			layout: "grid",
			columns: 3,
			show_brand: true,
			show_name: true,
			show_price: true,
			show_sale_badge: true,
			show_button: false,
			show_rating: false,
			button_text: "Ver producto",
			image_ratio: "square",
			card_radius: 12,
			card_shadow: true,
			background_color: "#ffffff",
			title_color: "#111827",
			brand_color: "#6b7280",
			price_color: "#ea580c",
			sale_price_color: "#16a34a",
			button_color: "#ea580c",
			button_text_color: "#ffffff",
			font_family: "inherit"
		});
		const imageRatio = computed(() => {
			return {
				square: "1 / 1",
				portrait: "3 / 4",
				landscape: "4 / 3"
			}[cardConfig.value.image_ratio] || "1 / 1";
		});
		const columns = computed(() => {
			if (cardConfig.value.layout === "list") return 1;
			const c = Number(cardConfig.value.columns) || 3;
			return Math.min(Math.max(c, 2), 6);
		});
		const cardStyle = computed(() => ({
			borderRadius: `${Number(cardConfig.value.card_radius) || 12}px`,
			backgroundColor: cardConfig.value.background_color || "#ffffff",
			boxShadow: cardConfig.value.card_shadow ? "0 1px 3px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.08)" : "none"
		}));
		const showBrand = computed(() => cardConfig.value.show_brand !== false);
		const showName = computed(() => cardConfig.value.show_name !== false);
		const showPrice = computed(() => cardConfig.value.show_price !== false);
		const showBadge = computed(() => cardConfig.value.show_sale_badge !== false);
		const showButton = computed(() => cardConfig.value.show_button === true);
		const showRating = computed(() => cardConfig.value.show_rating === true);
		function discountPercent(product) {
			const p = Number(product.price);
			const s = Number(product.sale_price);
			if (!s || !p) return 0;
			return Math.round((1 - s / p) * 100);
		}
		function formatPrice(price) {
			return (price || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 });
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({
				class: "max-w-7xl mx-auto px-4 py-12",
				style: { fontFamily: unref(cardConfig).font_family || "inherit" }
			}, _attrs))}>`);
			if (__props.config.title) _push(`<h2 class="text-2xl font-bold mb-8">${ssrInterpolate(__props.config.title)}</h2>`);
			else _push(`<!---->`);
			_push(`<div class="grid gap-4" style="${ssrRenderStyle({ gridTemplateColumns: `repeat(${unref(columns)}, minmax(0, 1fr))` })}"><!--[-->`);
			ssrRenderList(unref(products), (product) => {
				_push(ssrRenderComponent(_component_NuxtLink, {
					key: product.id,
					to: `/products/${product.slug}`,
					class: "bg-white overflow-hidden group",
					style: unref(cardStyle)
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="bg-gray-100 relative overflow-hidden" style="${ssrRenderStyle({ aspectRatio: unref(imageRatio) })}"${_scopeId}><img${ssrRenderAttr("src", product.images?.[0]?.url || "https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen")}${ssrRenderAttr("alt", product.name)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"${_scopeId}>`);
							if (unref(showBadge) && product.sale_price) _push(`<div class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded"${_scopeId}> -${ssrInterpolate(discountPercent(product))}% </div>`);
							else _push(`<!---->`);
							_push(`</div><div class="p-3"${_scopeId}>`);
							if (unref(showBrand) && product.brand?.name) _push(`<p class="text-xs mb-1" style="${ssrRenderStyle({ color: unref(cardConfig).brand_color })}"${_scopeId}>${ssrInterpolate(product.brand.name)}</p>`);
							else _push(`<!---->`);
							if (unref(showName)) _push(`<h3 class="text-sm font-medium line-clamp-2" style="${ssrRenderStyle({ color: unref(cardConfig).title_color })}"${_scopeId}>${ssrInterpolate(product.name)}</h3>`);
							else _push(`<!---->`);
							if (unref(showRating) && product.rating) {
								_push(`<div class="flex items-center gap-1 mt-1"${_scopeId}><!--[-->`);
								ssrRenderList(5, (i) => {
									_push(`<span class="${ssrRenderClass([i <= Math.round(product.rating) ? "text-yellow-500" : "text-gray-300", "text-sm"])}"${_scopeId}>★</span>`);
								});
								_push(`<!--]--><span class="text-xs text-gray-400"${_scopeId}>${ssrInterpolate(product.rating)}</span></div>`);
							} else _push(`<!---->`);
							if (unref(showPrice)) {
								_push(`<div class="mt-2 flex items-center space-x-2"${_scopeId}>`);
								if (product.sale_price) _push(`<span class="text-base font-bold" style="${ssrRenderStyle({ color: unref(cardConfig).sale_price_color })}"${_scopeId}> \$${ssrInterpolate(formatPrice(product.sale_price))}</span>`);
								else _push(`<!---->`);
								_push(`<span class="${ssrRenderClass(product.sale_price ? "text-xs line-through text-gray-400" : "text-base font-bold")}" style="${ssrRenderStyle(product.sale_price ? void 0 : { color: unref(cardConfig).price_color })}"${_scopeId}> \$${ssrInterpolate(formatPrice(product.price))}</span></div>`);
							} else _push(`<!---->`);
							if (unref(showButton)) _push(`<button type="button" class="mt-3 w-full text-sm font-semibold py-2 px-3 rounded transition-opacity hover:opacity-90" style="${ssrRenderStyle({
								backgroundColor: unref(cardConfig).button_color,
								color: unref(cardConfig).button_text_color
							})}"${_scopeId}>${ssrInterpolate(unref(cardConfig).button_text || "Ver producto")}</button>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else return [createVNode("div", {
							class: "bg-gray-100 relative overflow-hidden",
							style: { aspectRatio: unref(imageRatio) }
						}, [createVNode("img", {
							src: product.images?.[0]?.url || "https://placehold.co/400x400/e0e0e0/666?text=Sin+imagen",
							alt: product.name,
							class: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
						}, null, 8, ["src", "alt"]), unref(showBadge) && product.sale_price ? (openBlock(), createBlock("div", {
							key: 0,
							class: "absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded"
						}, " -" + toDisplayString(discountPercent(product)) + "% ", 1)) : createCommentVNode("", true)], 4), createVNode("div", { class: "p-3" }, [
							unref(showBrand) && product.brand?.name ? (openBlock(), createBlock("p", {
								key: 0,
								class: "text-xs mb-1",
								style: { color: unref(cardConfig).brand_color }
							}, toDisplayString(product.brand.name), 5)) : createCommentVNode("", true),
							unref(showName) ? (openBlock(), createBlock("h3", {
								key: 1,
								class: "text-sm font-medium line-clamp-2",
								style: { color: unref(cardConfig).title_color }
							}, toDisplayString(product.name), 5)) : createCommentVNode("", true),
							unref(showRating) && product.rating ? (openBlock(), createBlock("div", {
								key: 2,
								class: "flex items-center gap-1 mt-1"
							}, [(openBlock(), createBlock(Fragment, null, renderList(5, (i) => {
								return createVNode("span", {
									key: i,
									class: ["text-sm", i <= Math.round(product.rating) ? "text-yellow-500" : "text-gray-300"]
								}, "★", 2);
							}), 64)), createVNode("span", { class: "text-xs text-gray-400" }, toDisplayString(product.rating), 1)])) : createCommentVNode("", true),
							unref(showPrice) ? (openBlock(), createBlock("div", {
								key: 3,
								class: "mt-2 flex items-center space-x-2"
							}, [product.sale_price ? (openBlock(), createBlock("span", {
								key: 0,
								class: "text-base font-bold",
								style: { color: unref(cardConfig).sale_price_color }
							}, " $" + toDisplayString(formatPrice(product.sale_price)), 5)) : createCommentVNode("", true), createVNode("span", {
								class: product.sale_price ? "text-xs line-through text-gray-400" : "text-base font-bold",
								style: product.sale_price ? void 0 : { color: unref(cardConfig).price_color }
							}, " $" + toDisplayString(formatPrice(product.price)), 7)])) : createCommentVNode("", true),
							unref(showButton) ? (openBlock(), createBlock("button", {
								key: 4,
								type: "button",
								class: "mt-3 w-full text-sm font-semibold py-2 px-3 rounded transition-opacity hover:opacity-90",
								style: {
									backgroundColor: unref(cardConfig).button_color,
									color: unref(cardConfig).button_text_color
								}
							}, toDisplayString(unref(cardConfig).button_text || "Ver producto"), 5)) : createCommentVNode("", true)
						])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreProducts.vue
var _sfc_setup$20 = StoreProducts_vue_vue_type_script_setup_true_lang_default.setup;
StoreProducts_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreProducts.vue");
	return _sfc_setup$20 ? _sfc_setup$20(props, ctx) : void 0;
};
var StoreProducts_default = Object.assign(StoreProducts_vue_vue_type_script_setup_true_lang_default, { __name: "StoreProducts" });
//#endregion
//#region components/store/StoreProgress.vue?vue&type=script&setup=true&lang.ts
var StoreProgress_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreProgress",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const pct = computed(() => Math.min(100, Math.max(0, props.config.value || 0)));
		const color = computed(() => {
			return {
				primary: "#ea580c",
				success: "#16a34a",
				info: "#2563eb",
				warning: "#d97706",
				error: "#dc2626"
			}[props.config.color] || props.config.color || "#ea580c";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}>`);
			if (__props.config.type === "circular") {
				_push(`<div class="flex flex-col items-center"><div class="relative" style="${ssrRenderStyle({
					width: "110px",
					height: "110px"
				})}"><svg viewBox="0 0 36 36" class="w-full h-full -rotate-90"><circle cx="18" cy="18" r="15.9155" fill="none" stroke="#f3f4f6" stroke-width="3"></circle><circle cx="18" cy="18" r="15.9155" fill="none"${ssrRenderAttr("stroke", unref(color))} stroke-width="3" stroke-linecap="round"${ssrRenderAttr("stroke-dasharray", `${unref(pct)} 100`)}></circle></svg><span class="absolute inset-0 flex items-center justify-center font-bold text-lg">${ssrInterpolate(__props.config.value || 0)}% </span></div>`);
				if (__props.config.label) _push(`<span class="mt-2 text-sm text-gray-500">${ssrInterpolate(__props.config.label)}</span>`);
				else _push(`<!---->`);
				_push(`</div>`);
			} else {
				_push(`<div>`);
				if (__props.config.label) _push(`<div class="flex justify-between text-sm mb-1"><span class="font-medium text-gray-700">${ssrInterpolate(__props.config.label)}</span><span class="text-gray-500">${ssrInterpolate(__props.config.value || 0)}%</span></div>`);
				else _push(`<!---->`);
				_push(`<div class="w-full bg-gray-200 rounded-full h-3"><div class="rounded-full h-3 transition-all" style="${ssrRenderStyle({
					width: `${unref(pct)}%`,
					background: unref(color)
				})}"></div></div></div>`);
			}
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreProgress.vue
var _sfc_setup$19 = StoreProgress_vue_vue_type_script_setup_true_lang_default.setup;
StoreProgress_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreProgress.vue");
	return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
var StoreProgress_default = Object.assign(StoreProgress_vue_vue_type_script_setup_true_lang_default, { __name: "StoreProgress" });
//#endregion
//#region components/store/StorePromotions.vue?vue&type=script&setup=true&lang.ts
var StorePromotions_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StorePromotions",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		useApi();
		const promotions = ref([]);
		const loading = ref(true);
		function formatPrice(price) {
			return (price || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 });
		}
		function discount(promo) {
			if (!promo.sale_price || !promo.price) return 0;
			return Math.round((1 - promo.sale_price / promo.price) * 100);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-12" }, _attrs))}>`);
			if (__props.config.title) _push(`<h2 class="text-2xl font-bold mb-8">${ssrInterpolate(__props.config.title)}</h2>`);
			else _push(`<!---->`);
			if (unref(loading)) {
				_push(`<div class="grid grid-cols-1 md:grid-cols-2 gap-6"><!--[-->`);
				ssrRenderList(2, (i) => {
					_push(`<div class="h-48 bg-gray-200 animate-pulse rounded-xl"></div>`);
				});
				_push(`<!--]--></div>`);
			} else if (unref(promotions).length) {
				_push(`<div class="grid grid-cols-1 md:grid-cols-2 gap-6"><!--[-->`);
				ssrRenderList(unref(promotions), (promo) => {
					_push(ssrRenderComponent(_component_NuxtLink, {
						key: promo.id,
						to: `/products/${promo.slug}`,
						class: "relative bg-gradient-to-r from-orange-600 to-orange-800 text-white rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (promo.images?.[0]?.url) _push(`<div class="absolute inset-0 opacity-20"${_scopeId}><img${ssrRenderAttr("src", promo.images[0].url)}${ssrRenderAttr("alt", promo.name)} class="w-full h-full object-cover"${_scopeId}></div>`);
								else _push(`<!---->`);
								_push(`<div class="relative p-8"${_scopeId}><span class="inline-block bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-3"${_scopeId}> -${ssrInterpolate(discount(promo))}% </span><h3 class="text-xl font-bold mb-1 line-clamp-2"${_scopeId}>${ssrInterpolate(promo.name)}</h3><p class="text-orange-100 mb-4 text-sm"${_scopeId}><span class="line-through text-orange-300"${_scopeId}>\$${ssrInterpolate(formatPrice(promo.price))}</span>  \$${ssrInterpolate(formatPrice(promo.sale_price))}</p><span class="inline-block bg-white text-orange-600 px-6 py-2 rounded-lg font-medium group-hover:bg-orange-50"${_scopeId}> Ver oferta </span></div>`);
							} else return [promo.images?.[0]?.url ? (openBlock(), createBlock("div", {
								key: 0,
								class: "absolute inset-0 opacity-20"
							}, [createVNode("img", {
								src: promo.images[0].url,
								alt: promo.name,
								class: "w-full h-full object-cover"
							}, null, 8, ["src", "alt"])])) : createCommentVNode("", true), createVNode("div", { class: "relative p-8" }, [
								createVNode("span", { class: "inline-block bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-3" }, " -" + toDisplayString(discount(promo)) + "% ", 1),
								createVNode("h3", { class: "text-xl font-bold mb-1 line-clamp-2" }, toDisplayString(promo.name), 1),
								createVNode("p", { class: "text-orange-100 mb-4 text-sm" }, [createVNode("span", { class: "line-through text-orange-300" }, "$" + toDisplayString(formatPrice(promo.price)), 1), createTextVNode(" \xA0$" + toDisplayString(formatPrice(promo.sale_price)), 1)]),
								createVNode("span", { class: "inline-block bg-white text-orange-600 px-6 py-2 rounded-lg font-medium group-hover:bg-orange-50" }, " Ver oferta ")
							])];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(`<div class="text-center text-gray-500 py-8"> No hay promociones activas por el momento. </div>`);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StorePromotions.vue
var _sfc_setup$18 = StorePromotions_vue_vue_type_script_setup_true_lang_default.setup;
StorePromotions_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StorePromotions.vue");
	return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
var StorePromotions_default = Object.assign(StorePromotions_vue_vue_type_script_setup_true_lang_default, { __name: "StorePromotions" });
//#endregion
//#region components/store/StoreRating.vue?vue&type=script&setup=true&lang.ts
var StoreRating_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreRating",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const value = ref(props.config.value || 0);
		const max = computed(() => props.config.max || 5);
		const readonly = computed(() => props.config.readonly !== false);
		const sizeClass = computed(() => {
			return {
				small: "w-4 h-4",
				medium: "w-6 h-6",
				large: "w-8 h-8"
			}[props.config.size || "medium"] || "w-6 h-6";
		});
		const color = computed(() => {
			return {
				amber: "#f59e0b",
				orange: "#f97316",
				red: "#ef4444",
				yellow: "#eab308",
				green: "#22c55e",
				blue: "#3b82f6"
			}[props.config.color] || props.config.color || "#f59e0b";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8 flex justify-center" }, _attrs))}><div class="flex items-center gap-0.5"><!--[-->`);
			ssrRenderList(unref(max), (star) => {
				_push(`<button type="button"${ssrIncludeBooleanAttr(unref(readonly)) ? " disabled" : ""}${ssrRenderAttr("aria-label", `${star} estrellas`)}><svg viewBox="0 0 24 24" class="${ssrRenderClass([unref(sizeClass), "transition-colors"])}"${ssrRenderAttr("fill", star <= unref(value) ? unref(color) : "none")}${ssrRenderAttr("stroke", star <= unref(value) ? unref(color) : "#d1d5db")} stroke-width="1.5" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"></path></svg></button>`);
			});
			_push(`<!--]--></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreRating.vue
var _sfc_setup$17 = StoreRating_vue_vue_type_script_setup_true_lang_default.setup;
StoreRating_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreRating.vue");
	return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
var StoreRating_default = Object.assign(StoreRating_vue_vue_type_script_setup_true_lang_default, { __name: "StoreRating" });
//#endregion
//#region components/store/StoreSearch.vue?vue&type=script&setup=true&lang.ts
var StoreSearch_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreSearch",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		useRouter();
		useApi();
		const query = ref("");
		const results = ref([]);
		const searching = ref(false);
		const showResults = ref(false);
		function formatPrice(price) {
			return (price || 0).toLocaleString("es-MX", { minimumFractionDigits: 2 });
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-2xl mx-auto px-4 py-8" }, _attrs))}><div class="relative"><input${ssrRenderAttr("value", unref(query))} type="text"${ssrRenderAttr("placeholder", __props.config.placeholder || "Buscar productos...")} class="w-full px-6 py-4 pr-12 text-lg border-2 border-gray-200 rounded-xl focus:border-orange-600 focus:ring-2 focus:ring-orange-200 outline-none transition-all"><button class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button>`);
			if (unref(showResults) && (unref(results).length || unref(searching))) {
				_push(`<div class="absolute z-20 mt-2 w-full bg-white rounded-xl shadow-lg border overflow-hidden">`);
				if (unref(searching)) _push(`<div class="px-4 py-3 text-sm text-gray-500"><span class="inline-block w-4 h-4 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mr-2 align-middle"></span> Buscando... </div>`);
				else {
					_push(`<!--[--><!--[-->`);
					ssrRenderList(unref(results), (result) => {
						_push(ssrRenderComponent(_component_NuxtLink, {
							key: result.id,
							to: `/products/${result.slug}`,
							class: "flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors",
							onClick: ($event) => showResults.value = false
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<img${ssrRenderAttr("src", result.images?.[0]?.url || "https://placehold.co/60x60/e0e0e0/666")}${ssrRenderAttr("alt", result.name)} class="w-10 h-10 object-cover rounded"${_scopeId}><div class="flex-1 min-w-0"${_scopeId}><p class="text-sm font-medium truncate"${_scopeId}>${ssrInterpolate(result.name)}</p><p class="text-xs text-gray-500"${_scopeId}> \$ ${ssrInterpolate(formatPrice(result.sale_price || result.price))}</p></div>`);
								else return [createVNode("img", {
									src: result.images?.[0]?.url || "https://placehold.co/60x60/e0e0e0/666",
									alt: result.name,
									class: "w-10 h-10 object-cover rounded"
								}, null, 8, ["src", "alt"]), createVNode("div", { class: "flex-1 min-w-0" }, [createVNode("p", { class: "text-sm font-medium truncate" }, toDisplayString(result.name), 1), createVNode("p", { class: "text-xs text-gray-500" }, " $ " + toDisplayString(formatPrice(result.sale_price || result.price)), 1)])];
							}),
							_: 2
						}, _parent));
					});
					_push(`<!--]-->`);
					if (!unref(results).length && unref(query)) _push(`<div class="px-4 py-3 text-sm text-gray-500"> Sin resultados para &quot;${ssrInterpolate(unref(query))}&quot;. </div>`);
					else _push(`<!---->`);
					_push(`<!--]-->`);
				}
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreSearch.vue
var _sfc_setup$16 = StoreSearch_vue_vue_type_script_setup_true_lang_default.setup;
StoreSearch_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreSearch.vue");
	return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
var StoreSearch_default = Object.assign(StoreSearch_vue_vue_type_script_setup_true_lang_default, { __name: "StoreSearch" });
//#endregion
//#region components/store/StoreSeparator.vue?vue&type=script&setup=true&lang.ts
var StoreSeparator_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreSeparator",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-4" }, _attrs))}><hr style="${ssrRenderStyle({
				height: __props.config.height + "px",
				background: __props.config.color || "#e0e0e0",
				border: "none"
			})}"></div>`);
		};
	}
});
//#endregion
//#region components/store/StoreSeparator.vue
var _sfc_setup$15 = StoreSeparator_vue_vue_type_script_setup_true_lang_default.setup;
StoreSeparator_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreSeparator.vue");
	return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
var StoreSeparator_default = Object.assign(StoreSeparator_vue_vue_type_script_setup_true_lang_default, { __name: "StoreSeparator" });
//#endregion
//#region components/store/StoreSlider.vue?vue&type=script&setup=true&lang.ts
var StoreSlider_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreSlider",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const slides = computed(() => props.config.slides || []);
		const currentSlide = ref(0);
		ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "relative overflow-hidden" }, _attrs))}><div class="flex transition-transform duration-500" style="${ssrRenderStyle({ transform: `translateX(-${unref(currentSlide) * 100}%)` })}"><!--[-->`);
			ssrRenderList(unref(slides), (slide, idx) => {
				_push(`<div class="min-w-full relative flex items-center justify-center" style="${ssrRenderStyle({
					background: `url(${slide.image}) center/cover no-repeat`,
					minHeight: "400px"
				})}"><div class="absolute inset-0 bg-black/40"></div><div class="relative z-10 text-center text-white py-16 px-4">`);
				if (slide.title) _push(`<h2 class="text-3xl md:text-5xl font-bold mb-4">${ssrInterpolate(slide.title)}</h2>`);
				else _push(`<!---->`);
				if (slide.subtitle) _push(`<p class="text-lg md:text-xl">${ssrInterpolate(slide.subtitle)}</p>`);
				else _push(`<!---->`);
				_push(`</div></div>`);
			});
			_push(`<!--]--></div>`);
			if (unref(slides).length > 1) _push(`<button class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg></button>`);
			else _push(`<!---->`);
			if (unref(slides).length > 1) _push(`<button class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></button>`);
			else _push(`<!---->`);
			if (unref(slides).length > 1) {
				_push(`<div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2"><!--[-->`);
				ssrRenderList(unref(slides), (_, idx) => {
					_push(`<button class="${ssrRenderClass(["w-3 h-3 rounded-full transition-colors", idx === unref(currentSlide) ? "bg-orange-600" : "bg-white/50"])}"></button>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
//#endregion
//#region components/store/StoreSlider.vue
var _sfc_setup$14 = StoreSlider_vue_vue_type_script_setup_true_lang_default.setup;
StoreSlider_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreSlider.vue");
	return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
var StoreSlider_default = Object.assign(StoreSlider_vue_vue_type_script_setup_true_lang_default, { __name: "StoreSlider" });
//#endregion
//#region components/store/StoreSnackbar.vue?vue&type=script&setup=true&lang.ts
var StoreSnackbar_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreSnackbar",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const show = ref(false);
		let timeout = null;
		const color = computed(() => {
			return {
				primary: "#ea580c",
				success: "#16a34a",
				info: "#2563eb",
				warning: "#d97706",
				error: "#dc2626"
			}[props.config.color] || props.config.color || "#ea580c";
		});
		const positionClass = computed(() => {
			const map = {
				top: "top-4 left-1/2 -translate-x-1/2",
				bottom: "bottom-4 left-1/2 -translate-x-1/2",
				"top-left": "top-4 left-4",
				"top-right": "top-4 right-4",
				"bottom-left": "bottom-4 left-4",
				"bottom-right": "bottom-4 right-4"
			};
			return map[props.config.position] || map.bottom;
		});
		watch(show, (value) => {
			if (timeout) clearTimeout(timeout);
			if (value) timeout = setTimeout(() => {
				show.value = false;
			}, props.config.duration || 4e3);
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8 flex justify-center" }, _attrs))}><button class="px-6 py-2.5 rounded-lg text-white font-medium transition-colors" style="${ssrRenderStyle({ background: unref(color) })}"> Mostrar notificación </button>`);
			ssrRenderTeleport(_push, (_push) => {
				if (unref(show)) {
					_push(`<div class="${ssrRenderClass([unref(positionClass), "fixed z-50 flex items-center gap-3 rounded-lg shadow-lg px-4 py-3 text-white text-sm"])}" style="${ssrRenderStyle({ background: unref(color) })}"><span>${ssrInterpolate(__props.config.message || "Notificación")}</span>`);
					if (__props.config.action_text) _push(`<button class="font-semibold underline ml-2">${ssrInterpolate(__props.config.action_text)}</button>`);
					else {
						_push(`<button aria-label="Cerrar" class="opacity-80 hover:opacity-100">`);
						_push(ssrRenderComponent(_component_StoreIcon, {
							name: "close",
							class: "w-4 h-4"
						}, null, _parent));
						_push(`</button>`);
					}
					_push(`</div>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreSnackbar.vue
var _sfc_setup$13 = StoreSnackbar_vue_vue_type_script_setup_true_lang_default.setup;
StoreSnackbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreSnackbar.vue");
	return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
var StoreSnackbar_default = Object.assign(StoreSnackbar_vue_vue_type_script_setup_true_lang_default, { __name: "StoreSnackbar" });
//#endregion
//#region components/store/StoreSocial.vue?vue&type=script&setup=true&lang.ts
var StoreSocial_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreSocial",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		function hasNetwork(name) {
			return (props.config.networks || [
				"facebook",
				"instagram",
				"twitter"
			]).includes(name);
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8 flex justify-center space-x-6" }, _attrs))}>`);
			if (hasNetwork("facebook")) _push(`<a href="#" class="text-gray-600 hover:text-blue-600 transition-colors"><svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg></a>`);
			else _push(`<!---->`);
			if (hasNetwork("instagram")) _push(`<a href="#" class="text-gray-600 hover:text-pink-600 transition-colors"><svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"></path></svg></a>`);
			else _push(`<!---->`);
			if (hasNetwork("twitter")) _push(`<a href="#" class="text-gray-600 hover:text-sky-500 transition-colors"><svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg></a>`);
			else _push(`<!---->`);
			if (hasNetwork("youtube")) _push(`<a href="#" class="text-gray-600 hover:text-red-600 transition-colors"><svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg></a>`);
			else _push(`<!---->`);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreSocial.vue
var _sfc_setup$12 = StoreSocial_vue_vue_type_script_setup_true_lang_default.setup;
StoreSocial_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreSocial.vue");
	return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var StoreSocial_default = Object.assign(StoreSocial_vue_vue_type_script_setup_true_lang_default, { __name: "StoreSocial" });
//#endregion
//#region components/store/StoreSpacer.vue?vue&type=script&setup=true&lang.ts
var StoreSpacer_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreSpacer",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ style: { height: __props.config.height + "px" } }, _attrs))}></div>`);
		};
	}
});
//#endregion
//#region components/store/StoreSpacer.vue
var _sfc_setup$11 = StoreSpacer_vue_vue_type_script_setup_true_lang_default.setup;
StoreSpacer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreSpacer.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var StoreSpacer_default = Object.assign(StoreSpacer_vue_vue_type_script_setup_true_lang_default, { __name: "StoreSpacer" });
//#endregion
//#region components/store/StoreTable.vue?vue&type=script&setup=true&lang.ts
var StoreTable_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreTable",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}>`);
			if (__props.config.title) _push(`<h2 class="text-2xl font-bold mb-4">${ssrInterpolate(__props.config.title)}</h2>`);
			else _push(`<!---->`);
			_push(`<div class="overflow-x-auto"><table class="${ssrRenderClass([[__props.config.bordered ? "border border-gray-200" : "", __props.config.striped ? "divide-y divide-gray-100" : ""], "w-full text-left text-sm"])}"><thead><tr class="${ssrRenderClass([__props.config.striped ? "bg-gray-50" : "bg-orange-50"])}"><!--[-->`);
			ssrRenderList(__props.config.columns || [], (column, index) => {
				_push(`<th class="${ssrRenderClass([__props.config.bordered ? "border border-gray-200" : "", "px-4 py-2.5 font-semibold text-gray-700"])}">${ssrInterpolate(column.label || `Columna ${index + 1}`)}</th>`);
			});
			_push(`<!--]--></tr></thead><tbody class="${ssrRenderClass(__props.config.hover ? "divide-y divide-gray-100" : "")}"><!--[-->`);
			ssrRenderList(__props.config.rows || [], (row, rowIndex) => {
				_push(`<tr class="${ssrRenderClass(__props.config.hover ? "hover:bg-orange-50 transition-colors" : __props.config.striped && rowIndex % 2 === 1 ? "bg-gray-50" : "")}"><!--[-->`);
				ssrRenderList(row, (cell, cellIndex) => {
					_push(`<td class="${ssrRenderClass([__props.config.bordered ? "border border-gray-200" : "", "px-4 py-2.5 text-gray-600"])}">${ssrInterpolate(cell)}</td>`);
				});
				_push(`<!--]--></tr>`);
			});
			_push(`<!--]--></tbody></table></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreTable.vue
var _sfc_setup$10 = StoreTable_vue_vue_type_script_setup_true_lang_default.setup;
StoreTable_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreTable.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var StoreTable_default = Object.assign(StoreTable_vue_vue_type_script_setup_true_lang_default, { __name: "StoreTable" });
//#endregion
//#region components/store/StoreTabs.vue?vue&type=script&setup=true&lang.ts
var StoreTabs_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreTabs",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const activeTab = ref(0);
		const alignmentClass = computed(() => {
			return {
				start: "justify-start",
				center: "justify-center",
				end: "justify-end"
			}[props.config.alignment || "start"] || "justify-start";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}><div class="${ssrRenderClass([unref(alignmentClass), "flex gap-2 border-b border-gray-200 mb-4"])}"><!--[-->`);
			ssrRenderList(__props.config.tabs || [], (tab, index) => {
				_push(`<button class="${ssrRenderClass([index === unref(activeTab) ? "border-orange-600 text-orange-600" : "border-transparent text-gray-500 hover:text-gray-800", "px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px"])}">${ssrInterpolate(tab.label || `Pestaña ${index + 1}`)}</button>`);
			});
			_push(`<!--]--></div>`);
			if (__props.config.tabs?.[unref(activeTab)]) _push(`<div class="prose max-w-none text-gray-700">${ssrInterpolate(__props.config.tabs[unref(activeTab)].content)}</div>`);
			else _push(`<!---->`);
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreTabs.vue
var _sfc_setup$9 = StoreTabs_vue_vue_type_script_setup_true_lang_default.setup;
StoreTabs_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreTabs.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var StoreTabs_default = Object.assign(StoreTabs_vue_vue_type_script_setup_true_lang_default, { __name: "StoreTabs" });
//#endregion
//#region components/store/StoreTeam.vue?vue&type=script&setup=true&lang.ts
var StoreTeam_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreTeam",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const members = computed(() => props.config.members || []);
		const gridClass = computed(() => {
			return {
				1: "grid-cols-1",
				2: "grid-cols-1 md:grid-cols-2",
				3: "grid-cols-1 md:grid-cols-3",
				4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
				5: "grid-cols-1 md:grid-cols-3 lg:grid-cols-5",
				6: "grid-cols-1 md:grid-cols-3 lg:grid-cols-6"
			}[props.config.columns || 4] || "grid-cols-1 md:grid-cols-4";
		});
		function initials(name) {
			return (name || "M").split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase();
		}
		function networks(member) {
			return [
				"twitter",
				"linkedin",
				"facebook",
				"instagram"
			].filter((key) => member[key]).map((key) => ({
				key,
				url: member[key]
			}));
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-12" }, _attrs))}><div class="${ssrRenderClass([unref(gridClass), "grid gap-8"])}"><!--[-->`);
			ssrRenderList(unref(members), (member, index) => {
				_push(`<div class="text-center"><div class="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-orange-100 text-orange-700 font-bold text-2xl flex items-center justify-center">`);
				if (member.avatar) _push(`<img${ssrRenderAttr("src", member.avatar)}${ssrRenderAttr("alt", member.name)} class="w-full h-full object-cover">`);
				else _push(`<span>${ssrInterpolate(initials(member.name))}</span>`);
				_push(`</div><h3 class="font-semibold text-gray-900">${ssrInterpolate(member.name)}</h3><p class="text-sm text-gray-500">${ssrInterpolate(member.role)}</p><div class="flex justify-center gap-3 mt-3"><!--[-->`);
				ssrRenderList(networks(member), (network) => {
					_push(`<a${ssrRenderAttr("href", network.url)} target="_blank" rel="noopener" class="text-gray-400 hover:text-orange-600 transition-colors"${ssrRenderAttr("aria-label", network.key)}>`);
					_push(ssrRenderComponent(_component_StoreIcon, {
						name: network.key,
						class: "w-5 h-5"
					}, null, _parent));
					_push(`</a>`);
				});
				_push(`<!--]--></div></div>`);
			});
			_push(`<!--]--></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreTeam.vue
var _sfc_setup$8 = StoreTeam_vue_vue_type_script_setup_true_lang_default.setup;
StoreTeam_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreTeam.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var StoreTeam_default = Object.assign(StoreTeam_vue_vue_type_script_setup_true_lang_default, { __name: "StoreTeam" });
//#endregion
//#region components/store/TestimonialCard.vue?vue&type=script&setup=true&lang.ts
var TestimonialCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TestimonialCard",
	__ssrInlineRender: true,
	props: { item: {} },
	setup(__props) {
		const props = __props;
		const rating = computed(() => Math.min(5, Number(props.item.rating || 0)));
		const initials = computed(() => {
			return (props.item.name || "Cliente").split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase();
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white border border-gray-200 rounded-xl p-6 h-full flex flex-col" }, _attrs))}><div class="flex text-amber-500 mb-3"><!--[-->`);
			ssrRenderList(unref(rating), (star) => {
				_push(`<svg viewBox="0 0 24 24" class="w-5 h-5" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"></path></svg>`);
			});
			_push(`<!--]--></div><p class="text-gray-600 italic flex-grow">&quot;${ssrInterpolate(__props.item.quote)}&quot;</p><div class="flex items-center gap-3 mt-4"><div class="w-11 h-11 rounded-full overflow-hidden bg-orange-100 text-orange-700 font-semibold flex items-center justify-center">`);
			if (__props.item.avatar) _push(`<img${ssrRenderAttr("src", __props.item.avatar)}${ssrRenderAttr("alt", __props.item.name)} class="w-full h-full object-cover">`);
			else _push(`<span>${ssrInterpolate(unref(initials))}</span>`);
			_push(`</div><div><div class="font-semibold text-gray-900">${ssrInterpolate(__props.item.name)}</div><div class="text-sm text-gray-500">${ssrInterpolate(__props.item.role)}</div></div></div></div>`);
		};
	}
});
//#endregion
//#region components/store/TestimonialCard.vue
var _sfc_setup$7 = TestimonialCard_vue_vue_type_script_setup_true_lang_default.setup;
TestimonialCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/TestimonialCard.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var TestimonialCard_default = Object.assign(TestimonialCard_vue_vue_type_script_setup_true_lang_default, { __name: "TestimonialCard" });
//#endregion
//#region components/store/StoreTestimonials.vue?vue&type=script&setup=true&lang.ts
var StoreTestimonials_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreTestimonials",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const items = computed(() => props.config.items || []);
		const current = ref(0);
		const gridClass = computed(() => {
			return {
				1: "grid-cols-1",
				2: "grid-cols-1 md:grid-cols-2",
				3: "grid-cols-1 md:grid-cols-3",
				4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
			}[props.config.columns || 2] || "grid-cols-1 md:grid-cols-2";
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_TestimonialCard = TestimonialCard_default;
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}>`);
			if (__props.config.layout === "carousel") {
				_push(`<div class="relative"><div class="overflow-hidden"><div class="flex transition-transform duration-500" style="${ssrRenderStyle({ transform: `translateX(-${unref(current) * 100}%)` })}"><!--[-->`);
				ssrRenderList(unref(items), (item, index) => {
					_push(`<div class="min-w-full px-2">`);
					_push(ssrRenderComponent(_component_TestimonialCard, { item }, null, _parent));
					_push(`</div>`);
				});
				_push(`<!--]--></div></div>`);
				if (unref(items).length > 1) {
					_push(`<button class="absolute left-0 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-2 shadow hover:bg-gray-50" aria-label="Anterior">`);
					_push(ssrRenderComponent(_component_StoreIcon, {
						name: "chevron-down",
						class: "w-5 h-5 rotate-90"
					}, null, _parent));
					_push(`</button>`);
				} else _push(`<!---->`);
				if (unref(items).length > 1) {
					_push(`<button class="absolute right-0 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-2 shadow hover:bg-gray-50" aria-label="Siguiente">`);
					_push(ssrRenderComponent(_component_StoreIcon, {
						name: "chevron-down",
						class: "w-5 h-5 -rotate-90"
					}, null, _parent));
					_push(`</button>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			} else {
				_push(`<div class="${ssrRenderClass([unref(gridClass), "grid gap-6"])}"><!--[-->`);
				ssrRenderList(unref(items), (item, index) => {
					_push(ssrRenderComponent(_component_TestimonialCard, {
						key: index,
						item
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			}
			_push(`</section>`);
		};
	}
});
//#endregion
//#region components/store/StoreTestimonials.vue
var _sfc_setup$6 = StoreTestimonials_vue_vue_type_script_setup_true_lang_default.setup;
StoreTestimonials_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreTestimonials.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var StoreTestimonials_default = Object.assign(StoreTestimonials_vue_vue_type_script_setup_true_lang_default, { __name: "StoreTestimonials" });
//#endregion
//#region components/store/StoreText.vue?vue&type=script&setup=true&lang.ts
var StoreText_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreText",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}><div class="prose max-w-none" style="${ssrRenderStyle({ textAlign: __props.config.alignment || "left" })}">${ssrInterpolate(__props.config.content)}</div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreText.vue
var _sfc_setup$5 = StoreText_vue_vue_type_script_setup_true_lang_default.setup;
StoreText_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreText.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var StoreText_default = Object.assign(StoreText_vue_vue_type_script_setup_true_lang_default, { __name: "StoreText" });
//#endregion
//#region components/store/StoreTimeline.vue?vue&type=script&setup=true&lang.ts
var StoreTimeline_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreTimeline",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreIcon = StoreIcon_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8" }, _attrs))}><div class="relative border-l-2 border-orange-200 ml-3 pl-6 space-y-6"><!--[-->`);
			ssrRenderList(__props.config.items || [], (item, index) => {
				_push(`<div class="relative"><span class="absolute -left-[38px] top-1 w-4 h-4 rounded-full bg-orange-600 ring-4 ring-orange-100 flex items-center justify-center">`);
				if (item.icon) _push(ssrRenderComponent(_component_StoreIcon, {
					name: item.icon,
					class: "w-3 h-3 text-white"
				}, null, _parent));
				else _push(`<!---->`);
				_push(`</span><div class="font-medium text-gray-900">${ssrInterpolate(item.title || `Evento ${index + 1}`)}</div><div class="text-sm text-gray-500">${ssrInterpolate(item.content)}</div></div>`);
			});
			_push(`<!--]--></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreTimeline.vue
var _sfc_setup$4 = StoreTimeline_vue_vue_type_script_setup_true_lang_default.setup;
StoreTimeline_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreTimeline.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var StoreTimeline_default = Object.assign(StoreTimeline_vue_vue_type_script_setup_true_lang_default, { __name: "StoreTimeline" });
//#endregion
//#region components/store/StoreTooltip.vue?vue&type=script&setup=true&lang.ts
var StoreTooltip_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreTooltip",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const tooltipPosition = computed(() => {
			const map = {
				top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
				bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
				left: "right-full top-1/2 -translate-y-1/2 mr-2",
				right: "left-full top-1/2 -translate-y-1/2 ml-2"
			};
			return map[props.config.position] || map.top;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 py-8 flex justify-center" }, _attrs))}><div class="relative inline-block group"><button class="px-5 py-2.5 rounded-lg text-white font-medium bg-orange-600 hover:bg-orange-700 transition-colors">${ssrInterpolate(__props.config.text || "Pasa el cursor")}</button><div class="${ssrRenderClass([unref(tooltipPosition), "absolute z-20 whitespace-nowrap rounded-lg bg-gray-900 text-white text-sm px-3 py-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"])}">${ssrInterpolate(__props.config.content || "Contenido del tooltip")}</div></div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreTooltip.vue
var _sfc_setup$3 = StoreTooltip_vue_vue_type_script_setup_true_lang_default.setup;
StoreTooltip_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreTooltip.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var StoreTooltip_default = Object.assign(StoreTooltip_vue_vue_type_script_setup_true_lang_default, { __name: "StoreTooltip" });
//#endregion
//#region components/store/StoreVideo.vue?vue&type=script&setup=true&lang.ts
var StoreVideo_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreVideo",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const embedUrl = computed(() => {
			if (!props.config.url) return "";
			const url = props.config.url;
			if (url.includes("youtube.com") || url.includes("youtu.be")) {
				const id = url.match(/(?:v=|\/)([\w-]+)(?:\?|&|$)/)?.[1];
				return id ? `https://www.youtube.com/embed/${id}` : url;
			}
			return url;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "max-w-4xl mx-auto px-4 py-8" }, _attrs))}><div class="aspect-video bg-gray-100 rounded-lg overflow-hidden">`);
			if (__props.config.url) _push(`<iframe${ssrRenderAttr("src", unref(embedUrl))} class="w-full h-full" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`);
			else _push(`<div class="w-full h-full flex items-center justify-center text-gray-400"><svg class="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>`);
			_push(`</div></section>`);
		};
	}
});
//#endregion
//#region components/store/StoreVideo.vue
var _sfc_setup$2 = StoreVideo_vue_vue_type_script_setup_true_lang_default.setup;
StoreVideo_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreVideo.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var StoreVideo_default = Object.assign(StoreVideo_vue_vue_type_script_setup_true_lang_default, { __name: "StoreVideo" });
//#endregion
//#region components/store/StoreWhatsApp.vue?vue&type=script&setup=true&lang.ts
var StoreWhatsApp_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoreWhatsApp",
	__ssrInlineRender: true,
	props: { config: {} },
	setup(__props) {
		const props = __props;
		const number = computed(() => props.config.number?.replace(/[^0-9]/g, "") || "525551234567");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<a${ssrRenderAttrs(mergeProps({
				href: `https://wa.me/${unref(number)}?text=${encodeURIComponent(__props.config.message || "Hola!")}`,
				target: "_blank",
				class: "fixed bottom-6 right-6 z-40 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-colors"
			}, _attrs))}><svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg></a>`);
		};
	}
});
//#endregion
//#region components/store/StoreWhatsApp.vue
var _sfc_setup$1 = StoreWhatsApp_vue_vue_type_script_setup_true_lang_default.setup;
StoreWhatsApp_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/StoreWhatsApp.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
//#endregion
//#region composables/usePageRenderer.ts
var componentMap = {
	header: StoreHeader_default,
	footer: StoreFooter_default,
	banner: StoreBanner_default,
	slider: StoreSlider_default,
	products: StoreProducts_default,
	categories: StoreCategories_default,
	brands: StoreBrands_default,
	promotions: StorePromotions_default,
	news: StoreNews_default,
	text: StoreText_default,
	image: StoreImage_default,
	video: StoreVideo_default,
	button: StoreButton_default,
	html: StoreHtml_default,
	separator: StoreSeparator_default,
	spacer: StoreSpacer_default,
	gallery: StoreGallery_default,
	carousel: StoreCarousel_default,
	breadcrumb: StoreBreadcrumb_default,
	search: StoreSearch_default,
	cart: StoreCart_default,
	contact_form: StoreContactForm_default,
	google_maps: StoreGoogleMaps_default,
	whatsapp: Object.assign(StoreWhatsApp_vue_vue_type_script_setup_true_lang_default, { __name: "StoreWhatsApp" }),
	social: StoreSocial_default,
	newsletter: StoreNewsletter_default,
	popup: StorePopup_default,
	cookies: StoreCookieBanner_default,
	alert: StoreAlert_default,
	avatar: StoreAvatar_default,
	badge: StoreBadge_default,
	chip: StoreChip_default,
	tabs: StoreTabs_default,
	accordion: StoreAccordion_default,
	timeline: StoreTimeline_default,
	progress: StoreProgress_default,
	pagination: StorePagination_default,
	snackbar: StoreSnackbar_default,
	tooltip: StoreTooltip_default,
	list: StoreList_default,
	form: StoreForm_default,
	table: StoreTable_default,
	rating: StoreRating_default,
	counter: StoreCounter_default,
	countdown: StoreCountdown_default,
	testimonials: StoreTestimonials_default,
	features: StoreFeatures_default,
	pricing: StorePricing_default,
	team: StoreTeam_default,
	logos: StoreLogos_default
};
function usePageRenderer() {
	function getComponent(type) {
		return componentMap[type] || null;
	}
	return { getComponent };
}
//#endregion
//#region components/StorePageRenderer.vue?vue&type=script&setup=true&lang.ts
var StorePageRenderer_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StorePageRenderer",
	__ssrInlineRender: true,
	props: { components: {} },
	setup(__props) {
		const { getComponent } = usePageRenderer();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><!--[-->`);
			ssrRenderList(__props.components, (component) => {
				ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(getComponent)(component.type)), {
					key: component.id,
					config: component.config
				}, null), _parent);
			});
			_push(`<!--]--></div>`);
		};
	}
});
//#endregion
//#region components/StorePageRenderer.vue
var _sfc_setup = StorePageRenderer_vue_vue_type_script_setup_true_lang_default.setup;
StorePageRenderer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/StorePageRenderer.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StorePageRenderer_default = Object.assign(StorePageRenderer_vue_vue_type_script_setup_true_lang_default, { __name: "StorePageRenderer" });

export { StorePageRenderer_default as S };
//# sourceMappingURL=StorePageRenderer-B9Ea1Rvl.mjs.map
