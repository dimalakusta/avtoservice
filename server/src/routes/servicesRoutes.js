import { Router } from 'express'; 

import * as servicesController from '../controllers/servicesController.js'

const servicesRoutes = Router();

servicesRoutes.get('/services', servicesController.getServices);
servicesRoutes.get('/get_service/:id', servicesController.getService);
servicesRoutes.post('/add_service', servicesController.createService);
servicesRoutes.put('/update_service/:id',servicesController.updateService);
servicesRoutes.delete('/delete_service/:id', servicesController.deleteService);

export default servicesRoutes;