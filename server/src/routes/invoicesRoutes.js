import { Router } from 'express'; 

import * as invoicesController from '../controllers/invoicesController.js'

const invoicesRoutes = Router();

invoicesRoutes.get('/invoices', invoicesController.getInvoices);
invoicesRoutes.get('/invoice/:id', invoicesController.getInvoice);
invoicesRoutes.get('/invoices_providers', invoicesController.getInvoicesProviders);
invoicesRoutes.get('/invoice_good/:id', invoicesController.getInvoiceGood);
invoicesRoutes.post('/add_goods_to_invoice/:id', invoicesController.addGoodsToInvoice);
invoicesRoutes.post('/create_provider', invoicesController.createInvoiceProvider);
invoicesRoutes.post('/create_invoice', invoicesController.createInvoice);
invoicesRoutes.delete('/delete_invoice/:id', invoicesController.deleteInvoice);
invoicesRoutes.delete('/delete_invoice_good/:id', invoicesController.deleteInvoiceGood);
invoicesRoutes.put('/update_invoice_number/:id', invoicesController.updateInvoiceNumber);
invoicesRoutes.put('/update_invoice_created_date/:id', invoicesController.updateInvoiceDate);
invoicesRoutes.put('/update_invoice_status/:id', invoicesController.updateInvoiceStatus);
invoicesRoutes.put('/update_invoice_good/:id', invoicesController.updateInvoiceGood);
invoicesRoutes.put('/update_invoice_provider/:id', invoicesController.updateInvoiceProvider);

export default invoicesRoutes;