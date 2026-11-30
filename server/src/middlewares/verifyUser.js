import jwt from 'jsonwebtoken';
import config from '../config.js';

export const verifyUser = (req, res, next) => {
	const token = req.cookies.token;
	if (!token) {
		return res.status(401).json({ Error: 'You are not authenticated' });
	}

	try {
		const decoded = jwt.verify(token, config.jwt.secret);
		req.id_user = decoded.id_user;
		req.name = decoded.name;
		req.role = decoded.role;
		next();
	} catch (error) {
		console.log(error);
		return res.status(401).json({ Error: 'Token is not okey' });
	}
};
