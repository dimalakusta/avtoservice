import { Router } from 'express'; 
import * as clientsController from '../controllers/clientsController.js'

const clientsRoutes = Router();

clientsRoutes.get('/clients', clientsController.getClients);
clientsRoutes.get('/client/:id', clientsController.getClient);
clientsRoutes.get('/client_cars/:id', clientsController.getClientCars);
clientsRoutes.get('/client_orders/:id', clientsController.getClientOrders);
clientsRoutes.post('/add_client_car', clientsController.createClientCar);
clientsRoutes.put('/update_user_info/:id', clientsController.updateClient);
clientsRoutes.delete('/delete_client/:id', clientsController.deleteClient);

export default clientsRoutes;