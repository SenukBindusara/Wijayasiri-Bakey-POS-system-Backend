import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import dotenv from "dotenv";

dotenv.config();


const PORT = process.env.PORT;

connectDB();

app.listen(PORT,() => {
    console.log(`Serve running on port ${PORT}`);
});  