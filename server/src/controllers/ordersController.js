import * as ordersService from '../services/ordersService.js';

export const getOrdersForUser = async (req, res, next) => {
	try {
		const result = await ordersService.getOrdersByUserId({ id_user: req.id_user });

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const getOrders = async (req, res, next) => {
	const id_employee = req.query.id_employee ? parseInt(req.query.id_employee) : undefined;

	try {
		const result = await ordersService.getOrders({ id_employee });

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const createOrder = async (req, res, next) => {
	try {
		const result = await ordersService.createOrder({
			id_user: req.id_user,
			id_car: req.body.id_car,
			order_items: req.body.orderServices,
			order_items_goods: req.body.orderGoods,
		});

		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const updateOrder = async (req, res, next) => {
	const { id_employee, status } = req.body;
	const id_order = parseInt(req.params.id);

	if (status && (status > 2 || status < 0)) {
		return res.status(403).json({ message: 'Invalid status value' });
	}
	try {
		const result = await ordersService.updateOrder({
			id_order,
			id_employee,
			status,
		});

		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const updateOrderPaid = async (req, res, next) => {
	const id_order = parseInt(req.params.id);
	const paid = req.body.paid;

	try {
		const result = await ordersService.updateOrderPaid({
			id_order,
			paid,
		});

		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const deleteOrder = async (req, res, next) => {
	const id_order = parseInt(req.params.id);

	try {
		const result = await ordersService.deleteOrder({ id_order });

		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const deleteOrderItem = async (req, res, next) => {
	const id_order_item = parseInt(req.params.id);

	try {
		const result = await ordersService.deleteOrderItem({ id_order_item });

		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const deleteOrderItemGoods = async (req, res, next) => {
	const id_order_item_goods = parseInt(req.params.id);

	try {
		const result = await ordersService.deleteOrderItemGoods({ id_order_item_goods });

		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const setDiscount = async (req, res, next) => {
	const id_order = parseInt(req.params.id);
	const discount = req.body.discount;

	try {
		const result = await ordersService.setDiscount({ id_order, discount });

		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const makeReceipt = async (req, res, next) => {
	const id_order = req.query.id_order ? parseInt(req.query.id_order) : undefined;

	if (!id_order) {
		return res.status(400).json({ message: 'Invalid order id' });
	}

	try {
		const result = await ordersService.getOrder({ id_order });

		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};
