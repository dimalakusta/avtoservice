import createHttpError from 'http-errors';
import db from '../db.js';

export async function getEmployees() {
	const sql = 'SELECT * FROM employees';

	const [employees] = await db.query(sql);

	return employees;
}

export async function getEmployee({ id }) {
	const sql = 'SELECT * FROM employees WHERE id_employee = ?';

	const [employee] = await db.query(sql, id);
	if (employee.length === 0) {
		throw new createHttpError.NotFound('Employee not found');
	}

	return employee;
}

export async function createEmployee({ name, surname, position, photoUrl }) {
	const sql = 'INSERT INTO employees (name, surname, position, image) VALUES (?,?,?,?)';

	const values = [name, surname, position, photoUrl];

	const [result] = await db.query(sql, values);

	if (result.affectedRows === 0) {
		throw new createHttpError.InternalServerError('Failed to create employee');
	}

	return result;
}

export async function updateEmployee({ id, name, surname, position, photoUrl }) {
	const sql =
		'UPDATE employees SET `name` = ?, `surname` = ?, `position` = ?, `image` = COALESCE(?, image) WHERE id_employee = ?';
	const values = [name, surname, position, photoUrl, id];

	const [result] = await db.query(sql, values);

	if (result.affectedRows === 0) {
		throw new createHttpError.InternalServerError('Failed to update employee');
	}

	return result;
} 

export async function deleteEmployee({ id }) {
	const sql = 'DELETE FROM employees WHERE id_employee = ?';

	const [result] = await db.query(sql, [id]);

	return result;
}
