import { calcTotalPrice } from './calcTotalPrice';

export const getCartFromLS = () => {
	const json = localStorage.getItem('cart');
	const cart = json ? JSON.parse(json) : {};
	const totalPrice = calcTotalPrice(cart.items);
	const id_car = cart.id_car ?? null;
	return {
		items: cart.items ?? [],
		totalPrice: totalPrice ?? 0,
		id_car: id_car,
	};
};

export const getCartGoodsFromLS = () => {
	const json = localStorage.getItem('cart_goods');
	const cart = json ? JSON.parse(json) : {};
	const totalPrice = calcTotalPrice(cart.items);
	return {
		items: cart.items ?? [],
		totalPrice: totalPrice ?? 0,
	};
};
