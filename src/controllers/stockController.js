import Stock from "../models/stock.js";
import stockHistory from "../models/stockHistory.js";

export const updateStock = async (req , res) =>{
    try {
        const {productId, branchId, quantity} = req.body;

        let stock = await Stock.findOne({productId, branchId});

        if(!stock){
            stock = new Stock({productId, branchId,quantity});


        }else{
            stock.quantity+= quantity;
        }

        await stock.save();


        await stockHistory.create({
            productId,
            branchId,
            change:quantity,
            reason:"manual",
            updateBy:req.user.id
        });

        res.json({
            message:"Stock update",
            stock
        });
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};


export const getStockByBranch = async (req, res) =>{
    try {
        const {branchId} = req.params;

        const stock = await Stock.find({ branchId }).populate(
          "productId",
          "name price",
        );

        res.json(stock);

    } catch (error) {
        res.status(500).json({message:error.message});
    }
};