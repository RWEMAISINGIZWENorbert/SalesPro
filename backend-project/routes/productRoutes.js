import { Router } from 'express';
import { createProduct, getAll, editProduct, deleteProduct } from '../controllers/productController.js';

const productRouter = Router();
productRouter.post('/create', createProduct);
productRouter.get('/getAll', getAll);
productRouter.put('/edit/:id', editProduct);
productRouter.delete('/delete/:id', deleteProduct);

export default productRouter;