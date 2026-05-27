import { Router } from "express";
import { getAll,createwarehouse } from "../controllers/warehouseController.js";
const warehouseRouter = Router();

warehouseRouter.get("/", getAll);
warehouseRouter.post("/", createwarehouse);

export default warehouseRouter;
