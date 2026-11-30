import * as usersService from '../services/usersService.js';

export const updateUser = async (req, res, next) => {
	try {
		const result = await usersService.updateUser({
            id: req.id_user,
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
