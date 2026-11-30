import * as goodsService from '../services/goodsService.js';

export const getGoods = async (req, res, next) => {
	try {
		const result = await goodsService.getGoods();

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const getGood = async (req, res, next) => {
	try {
		const result = await goodsService.getGood({
			id: req.params.id,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const createGood = async (req, res, next) => {
	try {
		const result = await goodsService.createGood({
			code: req.body.code,
			title: req.body.title,
			price: req.body.price,
			quantity: req.body.quantity,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const updateGood = async (req, res, next) => {
	try {
		const result = await goodsService.updateGood({
            id: req.params.id,
			code: req.body.code,
			title: req.body.title,
			price: req.body.price,
			quantity: req.body.quantity,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};


export const updateGoodQuantity = async (req, res, next) => {

	try {
		const result = await goodsService.updateGoodQuantity({
			order_items_goods: req.body.orderGoods,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const deleteGood = async (req, res, next) => {
	try {
		const result = await goodsService.deleteGood({
			id: req.params.id,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};



