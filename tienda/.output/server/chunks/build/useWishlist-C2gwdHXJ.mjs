import { c as useApi, b as useCustomerAuth, k as useLocalStorage } from '../virtual/entry.mjs';

//#region composables/useWishlist.ts
function useWishlist() {
	const api = useApi();
	const { isLoggedIn } = useCustomerAuth();
	const ids = useLocalStorage("wishlist-ids", [], {
		initOnMounted: true,
		serializer: {
			read: (v) => v ? JSON.parse(v) : [],
			write: (v) => JSON.stringify(v)
		}
	});
	function isWishlisted(id) {
		return ids.value.includes(id);
	}
	async function fetchServer() {
		if (!isLoggedIn.value) return;
		try {
			const products = (await api.get("/customer/wishlist")).data?.data || [];
			ids.value = products.map((p) => p.id).filter(Boolean);
		} catch {}
	}
	async function toggle(product) {
		if (!product?.id) return;
		if (isWishlisted(product.id)) {
			ids.value = ids.value.filter((i) => i !== product.id);
			if (isLoggedIn.value) try {
				await api.delete(`/customer/wishlist/${product.id}`);
			} catch {}
		} else {
			ids.value = [...ids.value, product.id];
			if (isLoggedIn.value) try {
				await api.post(`/customer/wishlist/${product.id}`);
			} catch {}
		}
	}
	return {
		ids,
		isWishlisted,
		toggle,
		fetchServer
	};
}

export { useWishlist as u };
//# sourceMappingURL=useWishlist-C2gwdHXJ.mjs.map
