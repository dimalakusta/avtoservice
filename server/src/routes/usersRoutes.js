import { Router } from 'express';

import * as usersController from '../controllers/usersController.js';
import { verifyUser } from '../middlewares/verifyUser.js';

const usersRoutes = Router();

usersRoutes.put('/update_user', verifyUser, usersController.updateUser)

export default usersRoutes;
