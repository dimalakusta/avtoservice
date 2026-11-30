import * as invoicesService from '../services/invoicesService.js';



export const createInvoice = async (req, res, next) => {
	try {
        const { id_invoice, result } = await invoicesService.createInvoice({
			invoiceNumber: req.body.invoiceNumber,
			date: req.body.date,
			provider: req.body.provider,
			status: req.body.status,
		});

		res.json({ id_invoice, result }); 
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const getInvoices = async (req, res, next) => {
	try {
		const result = await invoicesService.getInvoices();

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const getInvoice = async (req, res, next) => {
	try {
		const result = await invoicesService.getInvoice({
			id: req.params.id,
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const getInvoiceGood = async (req, res, next) => {
	try {
		const result = await invoicesService.getInvoiceGood({
			id_invoice_item: req.params.id,
		});
		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const updateInvoiceGood = async (req, res, next) => {
	try {
		const result = await invoicesService.updateInvoiceGood({
			id_invoice_item: req.params.id,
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

export const addGoodsToInvoice = async (req, res, next) => {
	try {
		const result = await invoicesService.addGoodsToInvoice({
			id_invoice: req.params.id,
			goods: req.body.goods,
		});
		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const deleteInvoiceGood = async (req, res, next) => {
	try {
		const result = await invoicesService.deleteInvoiceGood({
			id: req.params.id,
		});
		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const deleteInvoice = async (req, res, next) => {
	const id_invoice = parseInt(req.params.id);
	try {
		const result = await invoicesService.deleteInvoice({ id_invoice });

		res.json({ Status: 'Success', ...result });
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const updateInvoiceNumber = async (req, res, next) => {
	try {
		const result = await invoicesService.updateInvoiceNumber({
			id: req.params.id,
			number: req.body.number
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const updateInvoiceStatus = async (req, res, next) => {
	try {
		const result = await invoicesService.updateInvoiceStatus({
			id: req.params.id,
			status: req.body.status
		});
		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const getInvoicesProviders = async (req, res, next) => {
	try {
		const result = await invoicesService.getInvoicesProviders();

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const createInvoiceProvider = async (req, res, next) => {
	try {
		const result = await invoicesService.createInvoiceProvider({
			title: req.body.title,
		});
		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const updateInvoiceProvider = async (req, res, next) => {
	try {
		const result = await invoicesService.updateInvoiceProvider({
			id: req.params.id,
			providerId: req.body.providerId
		});
		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const updateInvoiceDate = async (req, res, next) => {
	try {
		const result = await invoicesService.updateInvoiceDate({
			id: req.params.id,
			created_at: req.body.created_at
		});
		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};