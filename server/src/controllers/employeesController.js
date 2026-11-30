import * as employeesService from '../services/employeesService.js';

export const getEmployees = async (req, res, next) => {
	try {
		const result = await employeesService.getEmployees();

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const getEmployee = async (req, res, next) => {
	try {
		const result = await employeesService.getEmployee({
			id: req.params.id,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const createEmployee = async (req, res, next) => {
	try {
		const result = await employeesService.createEmployee({
			name: req.body.name,
			surname: req.body.surname,
			position: req.body.position,
			photoUrl: req.file.filename,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const updateEmployee = async (req, res, next) => {
	const photoUrl = req.file ? req.file.filename : null;
	try {
		const result = await employeesService.updateEmployee({
			id: req.params.id,
			name: req.body.name,
			surname: req.body.surname,
			position: req.body.position,
			photoUrl: photoUrl,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const deleteEmployee = async (req, res, next) => {
	try {
		const result = await employeesService.deleteEmployee({
			id: req.params.id,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};
