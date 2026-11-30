import * as carsService from '../services/carsService.js';

export const createCar = async (req, res, next) => {
    try {
        const result = await carsService.createCar({
            id_user: req.id_user,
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

export const getCars = async (req, res, next) => {
    try {
        const result = await carsService.getCars({
            id_user: req.id_user,
        });
        res.json(result);
    } catch (err) {
        console.log(err);
        next(err);
    }
};

export const getCar = async (req, res, next) => {
    try {
        const result = await carsService.getCar({
            id_car : req.params.id
        });
        res.json(result);
    } catch (err) {
        console.log(err);
        next(err);
    }
};

export const updateCar = async (req, res, next) => {
    try {
        const result = await carsService.updateCar({
            id: req.params.id,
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

export const deleteCar = async (req, res, next) => {
	try {
		const result = await carsService.deleteCar({
			id: req.params.id,
		});
		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};