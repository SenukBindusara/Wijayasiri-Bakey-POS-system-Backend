import mongoose from "mongoose";
import category from "./category.js";

const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },

    price:{
        type:Number,
        required:true
    },

    categoryID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category",
        required:true
    },

   isActive:{
        type:Boolean,
        default:true
   } 
}, {timestamps:true});

export default mongoose.model("Product",productSchema);  