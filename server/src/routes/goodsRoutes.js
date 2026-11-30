import { Router } from 'express'; 
import * as goodsController from '../controllers/goodsController.js'

const goodsRoutes = Router();

goodsRoutes.get('/goods', goodsController.getGoods);
goodsRoutes.get('/get_good/:id', goodsController.getGood);
goodsRoutes.post('/add_good', goodsController.createGood);
goodsRoutes.put('/update_good/:id',goodsController.updateGood);
goodsRoutes.put('/update-quantity',goodsController.updateGoodQuantity);
goodsRoutes.delete('/delete_good/:id', goodsController.deleteGood);

export default goodsRoutes;