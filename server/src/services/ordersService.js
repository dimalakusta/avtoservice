import createHttpError from 'http-errors';

import db from '../db.js';

export async function getOrdersByUserId({ id_user }) {
	const sql = `
    SELECT * FROM orders 
    LEFT JOIN employees ON employees.id_employee = orders.id_employee 
    WHERE orders.id_user = ?
    ORDER BY orders.id_order`;

	const [orders] = await db.query(sql, [id_user]);

	if (orders.length === 0) {
		throw new createHttpError.NotFound('Orders not found');
	}

	const fetchOrderItems = async (order, index) => {
		const [results] = await db.query(
			`SELECT * FROM order_items 
            JOIN services ON services.id_service = order_items.id_service 
            WHERE order_items.id_order = ?`,
			[order.id_order],
		);

		orders[index].order_items = results;
		return;
	};

	const fetchCars = async (order, index) => {
		const [results] = await db.query(
			`SELECT * FROM cars 
            WHERE cars.id_car = ?`,
			[order.id_car],
		);

		orders[index].car = results[0];
		return;
	};

	const fetchOrderItemsGoods = async (order, index) => {
		const [results] = await db.query(
			`SELECT * FROM order_items_goods 
            JOIN goods ON goods.id_good = order_items_goods.id_good 
            WHERE order_items_goods.id_order = ?`,
			[order.id_order],
		);

		orders[index].order_items_goods = results;
		return;
	};

	const promises = orders.map(async (order, index) => {
		await fetchOrderItems(order, index);
		await fetchCars(order, index);
		await fetchOrderItemsGoods(order, index);
	});

	await Promise.all(promises);

	return orders;
}

export async function getOrders({ id_employee }) {
	const sql = `
    SELECT * FROM orders 
    JOIN users ON users.id = orders.id_user
    ${id_employee !== undefined ? 'WHERE orders.id_employee = ?' : ''} 
    ORDER BY orders.id_order`;

	const [orders] = await db.query(sql, [id_employee]);

	if (orders.length === 0) {
		throw new createHttpError.NotFound('Orders not found');
	}

	const fetchOrderItems = async (order, index) => {
		const [results] = await db.query(
			`SELECT * FROM order_items 
            JOIN services ON services.id_service = order_items.id_service 
            WHERE order_items.id_order = ?`,
			[order.id_order],
		);

		orders[index].order_items = results;
		return;
	};

	const fetchCars = async (order, index) => {
		const [results] = await db.query(
			`SELECT * FROM cars 
            WHERE cars.id_car = ?`,
			[order.id_car],
		);

		orders[index].car = results[0];
		return;
	};

	const fetchOrderItemsGoods = async (order, index) => {
		const [results] = await db.query(
			`SELECT * FROM order_items_goods 
            JOIN goods ON goods.id_good = order_items_goods.id_good 
            WHERE order_items_goods.id_order = ?`,
			[order.id_order],
		);

		orders[index].order_items_goods = results;
		return;
	};

	const promises = orders.map(async (order, index) => {
		await fetchOrderItems(order, index);
		await fetchCars(order, index);
		await fetchOrderItemsGoods(order, index);
	});

	await Promise.all(promises);

	return orders;
}


export async function createOrder({ id_user, id_car, order_items, order_items_goods }) {
	const sql = 'INSERT INTO orders (`id_user`,`discount`, `paid`, `id_car`) VALUES (?, 0,0, ?)';
	const values = [id_user, id_car];

	const [result] = await db.query(sql, values);
	const id_order = result.insertId;

	const promises = order_items.map(async (item) => {
		const sql = 'INSERT INTO order_items (`id_order`, `id_service`, `count`) VALUES (?)';
		const values = [id_order, item.id_service, item.count];

		await db.query(sql, [values]);
	});

	const promisesGoods = order_items_goods.map(async (item) => {
		const sql = 'INSERT INTO order_items_goods (`id_order`, `id_good`, `count`) VALUES (?)';
		const values = [id_order, item.id_good, item.count];

		await db.query(sql, [values]);
	});

	await Promise.all(promises);
	await Promise.all(promisesGoods);

	return { id_order };
}

export async function updateOrder({ id_order, id_employee, status }) {
	const sql = `UPDATE orders SET 
				${id_employee !== undefined ? 'id_employee = ?' : ''}
				${status !== undefined ? 'status = ?' : ''},
				${status == 2 ? 'finished_at = now()' : ' finished_at = NULL'}
				WHERE id_order = ?`;

	const values = [id_employee, status].filter((value) => (value !== undefined ? true : false));
	const [results] = await db.query(sql, [...values, id_order]);

	if (results.affectedRows === 0) {
		throw new createHttpError.NotFound('Order not found');
	}

	return { id_order };
}

export async function updateOrderPaid({ id_order, paid }) {
	const sql = `UPDATE orders SET paid = ? WHERE id_order = ?`;
	const [results] = await db.query(sql, [paid, id_order]);

	if (results.affectedRows === 0) {
		throw new createHttpError.NotFound('Order not found');
	}

	return { id_order };
}

export async function deleteOrder({ id_order }) {
	const sql = `DELETE FROM orders WHERE id_order = ?`;
	const [results] = await db.query(sql, [id_order]);

	if (results.affectedRows === 0) {
		throw new createHttpError.NotFound('Order not found');
	}

	return { id_order };
}

export async function deleteOrderItem({ id_order_item }) {
	const sql = `DELETE FROM order_items WHERE id_order_item = ?`;
	const [results] = await db.query(sql, [id_order_item]);

	if (results.affectedRows === 0) {
		throw new createHttpError.NotFound('Order item not found');
	}

	return { id_order_item };
}

export async function deleteOrderItemGoods({ id_order_item_goods }) {
	const sql = `DELETE FROM order_items_goods WHERE id_order_items_good = ?`;
	const [results] = await db.query(sql, [id_order_item_goods]);

	if (results.affectedRows === 0) {
		throw new createHttpError.NotFound('Order item good not found');
	}

	return { id_order_item_goods };
}

export async function setDiscount({ id_order, discount }) {
	const sql = `UPDATE orders SET discount = ? WHERE id_order = ?`;
	const [results] = await db.query(sql, [discount, id_order]);

	if (results.affectedRows === 0) {
		throw new createHttpError.NotFound('Order not found');
	}

	return { id_order };
}

export async function getOrder({ id_order }) {
	const sql = `
    SELECT orders.*, cars.brand AS car_brand, cars.model AS car_model, cars.year AS car_year, users.id AS id_user, users.name AS user_name, users.surname AS user_surname, users.phone AS user_phone, users.email AS user_email, employees.name AS employee_name, employees.surname AS employee_surname, employees.position AS employee_position 
	FROM orders 
	JOIN users ON users.id = orders.id_user
	LEFT JOIN cars ON cars.id_car = orders.id_car
	LEFT JOIN employees ON employees.id_employee = orders.id_employee
	WHERE orders.id_order = ?`;

	const [orders] = await db.query(sql, [id_order]);

	if (orders.length === 0) {
		throw new createHttpError.NotFound('Order not found');
	}

	const fetchOrderItems = async (order, index) => {
		const [results] = await db.query(
			`SELECT * FROM order_items 
            JOIN services ON services.id_service = order_items.id_service 
            WHERE order_items.id_order = ?`,
			[order.id_order],
		);

		orders[index].order_items = results;
		return;
	};

	const fetchOrderItemsGoods = async (order, index) => {
		const [results] = await db.query(
			`SELECT * FROM order_items_goods 
            JOIN goods ON goods.id_good = order_items_goods.id_good 
            WHERE order_items_goods.id_order = ?`,
			[order.id_order],
		);

		orders[index].order_items_goods = results;
		return;
	};

	const promises = orders.map(async (order, index) => {
		await fetchOrderItems(order, index);
		await fetchOrderItemsGoods(order, index);
	});

	await Promise.all(promises);

	return orders;
}
