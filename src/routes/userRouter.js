import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRole } from "../middleware/authMiddleware.js";
import { createUser, deleteUser, getUser, updatePin, updateUser } from "../controllers/userController.js";



const userRouter = express.Router();  



userRouter.post("/", protect, authorizeRole("admin"), createUser);
userRouter.get("/",protect,authorizeRole("admin"),getUser);
userRouter.put("/:id",protect,authorizeRole("admin"),updateUser);
userRouter.put("/:id/pin",protect,authorizeRole("admin"),updatePin);
userRouter.delete("/:id",protect,authorizeRole("admin"),deleteUser);

export default userRouter;    