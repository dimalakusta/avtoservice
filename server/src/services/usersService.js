import createHttpError from 'http-errors';
import db from '../db.js';

export async function updateUser({ id, name, surname, email, phone }) {
    const sql = 'UPDATE users set `name` = ?, `surname` = ?, `email` = ?, `phone` = ? WHERE id = ?';

    const values = [name, surname, email, phone, id];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to update user');
    }

    return result;
}
