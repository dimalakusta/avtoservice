import * as feedbacksService from '../services/feedbacksService.js';

export const getFeedbacks = async (req, res, next) => {
	try {
		const result = await feedbacksService.getFeedbacks();

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};

export const createFeedback = async (req, res, next) => {
	try {
		const result = await feedbacksService.createFeedback({
            id_user: req.id_user,
			feedback:req.body.feedback,
            rating:req.body.rating
		});

		res.json(result);
	} catch (err) {
		console.log(err);
		next(err);
	}
};