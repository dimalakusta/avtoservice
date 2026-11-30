import { Router } from 'express';

import * as ordersController from '../controllers/ordersController.js';
import { verifyUser } from '../middlewares/verifyUser.js';

const ordersRoutes = Router();

ordersRoutes.get('/orders', verifyUser, ordersController.getOrdersForUser);
ordersRoutes.get('/make_receipt', ordersController.makeReceipt);
ordersRoutes.get('/manage_orders', ordersController.getOrders);
ordersRoutes.post('/make_order', verifyUser, ordersController.createOrder);
ordersRoutes.put('/manage_orders/update_order/:id', ordersController.updateOrder);
ordersRoutes.put('/manage_orders/update_order_paid/:id', ordersController.updateOrderPaid);
ordersRoutes.put('/manage_orders/set_discount/:id', ordersController.setDiscount);
ordersRoutes.delete('/manage_orders/delete_order/:id', ordersController.deleteOrder);
ordersRoutes.delete('/manage_orders/delete_order_item/:id', ordersController.deleteOrderItem);
ordersRoutes.delete('/manage_orders/delete_order_item_good/:id',ordersController.deleteOrderItemGoods,);

export default ordersRoutes;
