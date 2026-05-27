import { Router } from "express";
import {getAll ,createTransaction, deleteTransaction, updateTransaction } from "../controllers/transactionController.js";

const transactionRouter = Router();

transactionRouter.get('/', getAll);
transactionRouter.post('/', createTransaction);
transactionRouter.put('/:id', updateTransaction);
transactionRouter.delete('/:id', deleteTransaction);