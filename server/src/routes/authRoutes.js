import { Router } from 'express';

import * as authController from '../controllers/authController.js';
import { verifyUser } from '../middlewares/verifyUser.js';
import { authenticateToken } from '../middlewares/authenticateToken.js';

const authRoutes = Router();

authRoutes.get('/', verifyUser, authController.getMe);
authRoutes.get('/logout', authController.logout);
authRoutes.post('/login', authController.login);
authRoutes.post('/register', authController.register);
authRoutes.post('/change_password', verifyUser, authController.changePassword);
authRoutes.post('/ping', authenticateToken)

export default authRoutes;
