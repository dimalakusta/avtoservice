import createHttpError from 'http-errors';
import db from '../db.js';
export async function createCar({ id_user, brand, model, year, vin }) {
    const sql = 'INSERT INTO cars (`id_user`, `brand`, `model`, `year`, `VIN`) VALUES(?,?,?,?,?)';
    const values = [id_user, brand, model, year, vin];
    console.log(values);
    const [result] = await db.query(sql, values);
    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to create car');
    }
    return result;
}
export async function getCars({ id_user }) {
	const sql = `SELECT * FROM cars WHERE id_user = ?`;
    const [cars] = await db.query(sql, id_user);
    if (cars.length === 0) {
        throw new createHttpError.NotFound('Cars not found');
    }
    return cars;
}
export async function getCar({ id_car}) {
	const sql = `SELECT * FROM cars WHERE id_car = ?`;
    const [cars] = await db.query(sql, id_car);
    if (cars.length === 0) {
        throw new createHttpError.NotFound('Car not found');
    }
    return cars;
}
export async function updateCar({ id, brand, model, year, vin }) {
    const sql = 'UPDATE cars set `brand` = ?, `model` = ?, `year` = ?, `VIN` = ? WHERE id_car = ?';
    const values = [brand, model, year, vin, id];
    const [result] = await db.query(sql, values);
    if (result.affectedRows === 0) {
        throw new createHttpError.InternalServerError('Failed to update car');
    }
    return result;
}
export async function deleteCar({ id }) {
	const sql = 'DELETE FROM cars WHERE id_car = ?';
    const [result] = await db.query(sql, [id]);
    return result;
}