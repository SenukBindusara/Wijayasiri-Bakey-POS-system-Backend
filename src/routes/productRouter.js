import express from "express";
import { authorizeRole, protect } from "../middleware/authMiddleware.js";
import { createProduct, getProduct } from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.post("/",protect,authorizeRole("admin"),createProduct);
productRouter.get("/",protect,getProduct);

export default productRouter;  