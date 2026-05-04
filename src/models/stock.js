import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
    productId :{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product",
        required : true
    },

    branchId:{
        type:String,
        required:true
    },

    quantity:{
        type:Number,
        default:0
    }
},{timestamps:true});

export default mongoose.model("Stock", stockSchema);