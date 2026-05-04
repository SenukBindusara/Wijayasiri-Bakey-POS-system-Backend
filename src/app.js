import express from "express";
import cors from "cors";
import authRouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRouter.js";
import categoryRouter from "./routes/categoryRouter.js";
import productRouter from "./routes/productRouter.js";
import stockRouter from "./routes/stockRouter.js";
import orderRouter from "./routes/orderRouter.js";



const app = express();

//app.use(cors());
app.use(express.json());

app.use("/api/auth",authRouter)
app.use("/api/users",userRouter)
app.use("/api/category",categoryRouter)
app.use("/api/product",productRouter)
app.use("/api/stock",stockRouter)
app.use("/api/order",orderRouter)

export default app;     