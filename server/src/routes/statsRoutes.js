import { Router } from 'express'; 

import * as statsController from '../controllers/statsController.js'

const statsRoutes = Router();

statsRoutes.get('/years', statsController.getYears);
statsRoutes.get('/earnings/:year/:month', statsController.getEmployeeEarningsByMonth);
statsRoutes.get('/total_earnings', statsController.getTotalEarnings);

export default statsRoutes;