import mongoose from "mongoose";


const stockHistory = new mongoose.Schema({
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product",
        required:true
    },

    branchId:{
        type:String,
        required:true
    },

    change: Number,

    reason:{
        type:String,
        enum:["manual", "sale", "edit"],
        default:"manual"
    },

    updatedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
}, {timestamps:true});

export default mongoose.model("StockHistory", stockHistory);