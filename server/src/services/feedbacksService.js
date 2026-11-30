import createHttpError from 'http-errors';
import db from '../db.js';

export async function getFeedbacks() {
    const sql = `
	    SELECT feedbacks.*, users.name AS user_name, users.surname AS user_surname
		FROM feedbacks 
		JOIN users ON users.id = feedbacks.id_user
	`;
    const [feedbacks] = await db.query(sql);

    return feedbacks; 
}

export async function createFeedback({ id_user, feedback, rating }) {
    const sql = 'INSERT INTO feedbacks (message, rate, id_user) VALUES (?, ?, ?)';

    const values = [feedback, rating, id_user];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to create good');
    }

    return result;

}