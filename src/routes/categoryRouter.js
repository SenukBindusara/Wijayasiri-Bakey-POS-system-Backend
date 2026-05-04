import express, { Router } from "express";
import { authorizeRole, protect } from "../middleware/authMiddleware.js";
import { creatCategory, getCategories } from "../controllers/CategoryController.js";

const categoryRouter = express.Router();

categoryRouter.post("/",protect,authorizeRole("admin"),creatCategory);
categoryRouter.get("/",protect,getCategories);

export default categoryRouter;