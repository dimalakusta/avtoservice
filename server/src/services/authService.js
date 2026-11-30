import bcrypt from 'bcrypt';
import createHttpError from 'http-errors';
import jwt from 'jsonwebtoken';

import db from '../db.js';
import config from '../config.js';

export async function register({ email, name, surname, phone, password }) {
	const checkPhoneQuery = 'SELECT COUNT(*) AS count FROM users WHERE phone = ?';
	const [phoneResult] = await db.query(checkPhoneQuery, phone);
	const phoneExists = phoneResult[0].count > 0;
	if (phoneExists) {
		throw new createHttpError.Conflict('Користувач із вказаним номером телефону вже існує');
	}

	const checkEmailQuery = 'SELECT COUNT(*) AS count FROM users WHERE email = ?';
	const [emailResult] = await db.query(checkEmailQuery, email);
	const emailExists = emailResult[0].count > 0;
	if (emailExists) {
		throw new createHttpError.Conflict('Користувач із вказаною електронною адресою вже існує');
	}

	const insertUserQuery =
		'INSERT INTO users (`name`,`surname`, `phone`, `email`, `password`, `role`) VALUES (?)';

	const salt = await bcrypt.genSalt(10);
	const hash = await bcrypt.hash(password, salt);

	const values = [name, surname, phone, email, hash, 'user'];

	const [result] = await db.query(insertUserQuery, [values]);
	if (result.affectedRows === 0) {
		throw new createHttpError.InternalServerError('Failed to register user');
	}

	console.log(result);
	return result;
}

export async function login({ email, password }) {
	const getUserQuery = 'SELECT * FROM users WHERE email = ?';
	const [data] = await db.query(getUserQuery, email);
	if (data.length === 0) {
		throw new createHttpError.NotFound('Користувач із введеним email не зареєстрований');
	}

	const user = data[0];
	const isPasswordValid = await bcrypt.compare(password, user.password);
	if (!isPasswordValid) {
		throw new createHttpError.BadRequest('Невірний пароль');
	}

	const token = jwt.sign(
		{ id_user: user.id, name: user.name, role: user.role },
		config.jwt.secret,
		{ expiresIn: config.jwt.expireIn },
	);

	return { token, role: user.role };
}

export async function changePassword({ id_user, oldPassword, newPassword }) {
	const getUserQuery = 'SELECT * FROM users WHERE id = ?';
	const [data] = await db.query(getUserQuery, id_user);
	if (data.length === 0) {
	  throw new createHttpError.NotFound('Користувача не знайдено');
	}
  
	const user = data[0];
  	const isPasswordValid = await bcrypt.compare(oldPassword, user.password);
	if (!isPasswordValid) {
	  throw new createHttpError.BadRequest('Невірний пароль');
	}
	const salt = await bcrypt.genSalt(10);
	const hash = await bcrypt.hash(newPassword, salt);
  	const updatePasswordQuery = 'UPDATE users SET password = ? WHERE id = ?';
	const [result] = await db.query(updatePasswordQuery, [hash, id_user]);
	if (result.affectedRows === 0) {
	  throw new createHttpError.InternalServerError('Failed to change password');
	}

	return result;
  }

export async function getMe({ id_user }) {
	const getUserQuery = 'SELECT id, name,surname,email,phone, role FROM users WHERE id = ?';
	const [data] = await db.query(getUserQuery, id_user);
	if (data.length === 0) {
		throw new createHttpError.NotFound('User not found');
	}

	return data[0];
}
