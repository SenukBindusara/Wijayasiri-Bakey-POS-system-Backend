import express from 'express';
import { authorizeRole, protect } from '../middleware/authMiddleware.js';
import { getStockByBranch, updateStock } from '../controllers/stockController.js';

const stockRouter = express.Router();

stockRouter.post("/",protect,authorizeRole("admin","cashier" ), updateStock);
stockRouter.get("/:branchId", protect,getStockByBranch);

export default stockRouter;