import * as servicesService from '../services/servicesService.js';

export const getServices = async (req, res, next) => {
	try {
		const result = await servicesService.getServices();

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const getService = async (req, res, next) => {
	try {
		const result = await servicesService.getService({
			id: req.params.id,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const createService = async (req, res, next) => {
	try {
		const result = await servicesService.createService({
			title: req.body.title,
			price: req.body.price,
			time: req.body.time,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const updateService = async (req, res, next) => {
	try {
		const result = await servicesService.updateService({
            id: req.params.id,
			title: req.body.title,
			price: req.body.price,
			time: req.body.time,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const deleteService = async (req, res, next) => {
	try {
		const result = await servicesService.deleteService({
			id: req.params.id,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};


