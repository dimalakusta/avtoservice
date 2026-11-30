import createHttpError from 'http-errors';
import db from '../db.js';

export async function getClients() {
    const sql = `SELECT * FROM users where role ='user'`;

    const [clients] = await db.query(sql);

    return clients;
}

export async function getClient({ id_user }) {
    const sql = `SELECT name,surname,email,phone  FROM users where id = ?`;

    const [clients] = await db.query(sql, id_user);
    if (clients.length === 0) {
        throw new createHttpError.NotFound('Client not found');
    }
    return clients;
}

export async function updateClient({ id, name, surname, email, phone }) {
    const sql = 'UPDATE users set `name` = ?, `surname` = ?, `email` = ?, `phone` = ? WHERE id = ?';
    const values = [name, surname, email, phone, id];
    const [result] = await db.query(sql, values);
    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to update user');
    }
    return result;
}

export async function getClientCars({ id_user }) {
    const sql = `SELECT * FROM cars WHERE id_user = ?`;
    const [cars] = await db.query(sql, id_user);
    if (cars.length === 0) {
        throw new createHttpError.NotFound('Cars not found');
    }
    return cars;
}

export async function createClientCar({ id_user, brand, model, year, vin }) {
    const sql = 'INSERT INTO cars (`id_user`, `brand`, `model`, `year`, `VIN`) VALUES(?,?,?,?,?)';
    const values = [id_user, brand, model, year, vin];
    console.log(values);
    const [result] = await db.query(sql, values);
    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to create car');
    }
    return result;
}

export async function getClientOrders({ id_employee, id_user }) {
    const sql = `
    SELECT *
FROM orders
JOIN users ON users.id = orders.id_user
WHERE (id_user = ? 
       ${id_employee !== undefined ? ' AND orders.id_employee = ?' : ''})  
ORDER BY orders.id_order

    `;

    const [orders] = await db.query(sql, [id_user,id_employee]);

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

export async function deleteClient({ id }) {
    const sql = 'DELETE FROM users WHERE id = ?';

    const [result] = await db.query(sql, [id]);

    return result;
}
