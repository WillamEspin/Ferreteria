import { h as useState } from '../virtual/entry.mjs';
import { t as StoreFooter_default } from './StoreFooter-DKqh5T3l.mjs';
import { t as StoreHeader_default } from './StoreHeader-WdPvirAf.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';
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
import './AuthModal-CBNLxvOt.mjs';
import './useWishlist-C2gwdHXJ.mjs';

//#region layouts/default.vue?vue&type=script&setup=true&lang.ts
var default_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "default",
	__ssrInlineRender: true,
	setup(__props) {
		const shippingBanner = useState("shipping-banner", () => "🚚 Envío gratis en pedidos mayores a $999");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreHeader = StoreHeader_default;
			const _component_StoreFooter = StoreFooter_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col min-h-screen" }, _attrs))}>`);
			if (unref(shippingBanner)) _push(`<div class="bg-orange-600 text-white text-center text-sm py-1.5">${ssrInterpolate(unref(shippingBanner))}</div>`);
			else _push(`<!---->`);
			_push(ssrRenderComponent(_component_StoreHeader, null, null, _parent));
			_push(`<main class="flex-1">`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</main>`);
			_push(ssrRenderComponent(_component_StoreFooter, null, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region layouts/default.vue
var _sfc_setup = default_vue_vue_type_script_setup_true_lang_default.setup;
default_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var default_default = default_vue_vue_type_script_setup_true_lang_default;

export { default_default as default };
//# sourceMappingURL=default-CBHBIsZG.mjs.map
