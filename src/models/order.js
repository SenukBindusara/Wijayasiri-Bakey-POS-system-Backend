import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    branchId:{
        type:String,
        required:true
    },

    cashierId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    items:[
        {
            productId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Product"
            },
            name:String,
            price:Number,
            qty:Number
        }
    ],

    total:Number,

    paymentMethod:{
        type:String,
        default:"cash"
    },

    status:{
        type:String,
        default:"completed"
    }
}, {timestamps:true});

export default mongoose.model("Order", orderSchema);