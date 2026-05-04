
import Stock from "../models/stock.js";
import Order from "../models/Order.js";
import StockHistory from "../models/stockHistory.js";


export const createOrder = async(req , res)=>{
    try {
        const {items, paymentMethod} = req.body;

        const branchId = req.user.branchID;
        const cashierId = req.user.id;
        

        let total = 0;

        for(let item of items){
            const stock = await Stock.findOne({
                productId:item.productId,
                branchId
            });
            
            if(!stock || stock.quantity < item.qty){
                return res.status(400).json({
                    message:`Insufficient Stock for ${item.name}`
                });
            }

            total += item.price * item.qty;
        }

        for(let item of items){
            const stock = await Stock.findOne({
                productId:item.productId,
                branchId

            });
            stock.quantity -= item.qty;
            await stock.save();


            await StockHistory.create({
                productId:item.productId,
                branchId,
                change: -item.qty,
                reason:"sale",
                updatedBy:cashierId
            });
        }

        const order = new Order({
            branchId,
            cashierId,
            items,
            total,
            paymentMethod
        });
        await order.save();

        res.status(201).json({
            message:"Order Placed",
            order
        });


    } catch (error) {
        res.status(500).json({message:error.message})
    }
};


export const getOrder = async (req, res)=>{
    try {
        const branchId = req.user.branchID;

        const order = await Order.find({branchId}).populate("cashierId", "name").sort({createAt: -1});

        res.json(order);


    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

export const getOrderById = async (req,res)=>{
    try {
        const order = await Order.findById(req.params.id).populate("cashierId","name");

        if (!order){
            return res.status(404).json({message:"Order not found"});
        }
        res.json(order);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};