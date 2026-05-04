import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createOrder, getOrder, getOrderById } from '../controllers/orderController.js';
import order from '../models/Order.js';

const orderRouter = express.Router();
orderRouter.post("/",protect,createOrder);
orderRouter.get("/",protect,getOrder);
orderRouter.get("/:id",protect,getOrderById);

export default orderRouter;