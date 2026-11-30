import jwt from 'jsonwebtoken';
import config from '../config.js';

export const authenticateToken = (req, res) =>{
    const token = req.body.token;
    if (!token) {
        return res.status(400).json({
            status: 400,
            data: 'Token is required'
        });
    }

    jwt.verify(token, config.jwt.secret, (err, decoded) => {
        if (err) {
            return res.status(401).json({
                status: 401,
                data: 'Invalid or expired token'
            });
        }

        // Успішна валідація токена
        return res.status(200).json({
            status: 200,
            data: {
                userId: decoded.id_user,
                username: decoded.name,
            }
        });
    });
}