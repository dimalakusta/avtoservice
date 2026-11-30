import * as authService from '../services/authService.js';

export const register = async (req, res, next) => {
	try {
		const result = await authService.register({
			email: req.body.email,
			name: req.body.name,
			surname: req.body.surname,
			phone: req.body.phone,
			password: req.body.password,
		});

		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const login = async (req, res, next) => {
	try {
		const result = await authService.login({
			email: req.body.email,
			password: req.body.password,
		});
		res.cookie('token', result.token);
		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const changePassword = async (req, res, next) => {
	try {
	  const result = await authService.changePassword({
		id_user: req.id_user,
		oldPassword: req.body.oldPassword,
		newPassword: req.body.newPassword,
	  });
	  res.json({ Status: 'Success', Message: 'Пароль успішно змінено', ...result });
	} catch (err) {
	  console.log(err);
	  next(err);
	}
  };

export const getMe = async (req, res, next) => {
	try {
		const result = await authService.getMe({
			id_user: req.id_user,
		});
		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const logout = async (req, res, next) => {
	try {
		res.clearCookie('token');
		res.json({ message: 'Logged out' });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

