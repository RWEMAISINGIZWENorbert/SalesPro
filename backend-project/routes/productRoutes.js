import { Router } from 'express';
import { createProduct, getAll, editProduct, deleteProduct } from '../controllers/productController.js';

const productRouter = Router();
productRouter.post('/', createProduct);
productRouter.get('/', getAll);
productRouter.put('/:id', editProduct);
productRouter.delete('/:id', deleteProduct);

export default productRouter;