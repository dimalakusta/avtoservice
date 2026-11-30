import { Router } from 'express'; 
import * as carsController from '../controllers/carsController.js'
import { verifyUser } from '../middlewares/verifyUser.js';

const carsRoutes = Router();

carsRoutes.post('/add_car', verifyUser, carsController.createCar);
carsRoutes.get('/cars',verifyUser, carsController.getCars);
carsRoutes.get('/car_inf/:id',carsController.getCar);
carsRoutes.put('/update_car/:id',carsController.updateCar);
carsRoutes.delete('/delete_car/:id', carsController.deleteCar);

export default carsRoutes;