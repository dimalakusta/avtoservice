import { Router } from 'express';

import * as employeesController from '../controllers/employeesController.js';
import { uploadStorage } from '../middlewares/uploadStorage.js';

const employeesRoutes = Router();

employeesRoutes.get('/employees', employeesController.getEmployees);
employeesRoutes.get('/get_employee/:id', employeesController.getEmployee);
employeesRoutes.post('/add_employee', uploadStorage.single('photo'), employeesController.createEmployee);
employeesRoutes.put('/update_employee/:id', uploadStorage.single('photo'), employeesController.updateEmployee);
employeesRoutes.delete('/delete_employee/:id', employeesController.deleteEmployee);

export default employeesRoutes;
