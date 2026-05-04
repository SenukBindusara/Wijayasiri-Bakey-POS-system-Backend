
import mongoose from "mongoose";


const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log ("mongoDB Conneceted");
    }catch(error){
        console.error(error);
        process.exit(1);
    }
};

export default connectDB;