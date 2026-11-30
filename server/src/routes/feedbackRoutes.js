import { Router } from 'express'; 
import * as feedbacksController from '../controllers/feedbackController.js'
import { verifyUser } from '../middlewares/verifyUser.js';

const feedbacksRoutes = Router();

feedbacksRoutes.get('/feedbacks', feedbacksController.getFeedbacks);
feedbacksRoutes.post('/add_feedback',verifyUser ,feedbacksController.createFeedback);

export default feedbacksRoutes;