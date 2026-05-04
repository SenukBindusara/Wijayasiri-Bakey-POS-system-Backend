import Category from "../models/category.js";

//Create Category

export const creatCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const exists = await Category.findOne({ name });
    if (exists) {
      return res.status(400).json({ message: "Category exists" });
    }

    const category = new Category({ name });
    await category.save();

    res.status(201).json({ category });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get Category
export const getCategories = async (req,res) =>{
    try{
        const categories = await Category.find();
        res.json(categories);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};    