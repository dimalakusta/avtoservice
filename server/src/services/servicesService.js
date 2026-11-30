import createHttpError from 'http-errors';
import db from '../db.js';


export async function getServices() {
    const sql = 'SELECT * FROM services';

    const [services] = await db.query(sql);
    
    return services;
}

export async function getService({ id }) {
    const sql = 'SELECT * FROM services WHERE id_service = ?';

    const [service] = await db.query(sql, id);
	if (service.length === 0) {
		throw new createHttpError.NotFound('Service not found');
	}

	return service;
}

export async function createService({ title, price, time }) {
    const sql = 'INSERT INTO services (`title`, `price`, `time`) VALUES(?,?,?)';

    const values = [title, price, time];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to create service');
    }

    return result;

}

export async function updateService({ id, title, price, time }) {
    const sql = 'UPDATE services set `title` = ?, `price` = ?, `time` = ? WHERE id_service = ?';

    const values = [title, price, time, id];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to update service');
    }

    return result;
}

export async function deleteService({ id }) {
    const sql = 'DELETE FROM services WHERE id_service = ?';

    const [result] = await db.query(sql, [id]);

	return result;
}
