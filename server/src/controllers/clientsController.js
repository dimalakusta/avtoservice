import * as clientsService from '../services/clientsService.js';

export const getClients = async (req, res, next) => {
	try {
		const result = await clientsService.getClients();

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const getClient = async (req, res, next) => {
	try {
		const result = await clientsService.getClient({
			id_user: req.params.id
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const getClientCars = async (req, res, next) => {
	try {
		const result = await clientsService.getClientCars({
			id_user: req.params.id
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const createClientCar = async (req, res, next) => {
    try {
        const result = await clientsService.createClientCar({
            id_user: req.body.id,
            brand: req.body.brand,
            model: req.body.model,
            year: req.body.year,
            vin: req.body.vin,
        });
        res.json(result);
    } catch (err) {
        console.log(err);
        next(err);
    }
};

export const updateClient = async (req, res, next) => {
    try {
        const result = await clientsService.updateClient({
            id: req.params.id,
            name: req.body.name,
            surname: req.body.surname, 
            email: req.body.email, 
            phone: req.body.phone,
        });
        res.json(result);
    } catch (err) {
        console.log(err);
        next(err);
    }
};

export const getClientOrders = async (req, res, next) => {
	const id_employee = req.query.id_employee ? parseInt(req.query.id_employee) : undefined;

	try {
		const result = await clientsService.getClientOrders({
			 id_employee,
			 id_user: req.params.id,

			});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};
export const deleteClient = async (req, res, next) => {
	try {
		const result = await clientsService.deleteClient({
			id: req.params.id,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};


