

//Creat Product 

import Product from "../models/product.js";

export const createProduct = async (req,res)=>{
    try{
        const {name,price,categoryID} = req.body;

        const product = new Product ({
            name,
            price,
            categoryID
        });

        await product.save();

        res.status(201).json(product);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

//Get product

export const getProduct = async (req,res)=>{
    try {
        const product = await Product.find().populate("categoryID", "name");

        res.json(product)
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};