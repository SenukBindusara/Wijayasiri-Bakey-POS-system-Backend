
import User from "../models/user.js";


//Create User (Admin only)

export const createUser = async(req,res)=>{
    try{
        const {name,pin,role,branchID,userCode} = req.body;
        

        const existing = await User.findOne({userCode});
        if(existing){
            return res.status(400).json({message:"User Code already exists"});
        }

        const user = new User({
            name,
            pin,
            role,
            branchID,
            userCode
        });
        await user.save();

        res.status(201).json({
            message:"User Created",
            user
        });
        

    }catch(error){
        res.status(500).json({message:error.message});
    }
};


// get All Users
export const getUser = async (req,res) =>{
    try{
        const usera = await User.find().select("-pin");
        res.json(usera);

    }catch(error){
        res.status(500).json({message:error.message});
    }
};
//Update User
export const updateUser = async(req,res) =>{
    try{
        const {name,role,branchID,isActive} = req.body;
        const user = await User.findById(req.params.id);
        if (!user){
            return res.status(404).json({message:"User not found"});
        }

        user.name = name || user.name;
        user.role = role || user.role;
        user.branchID = branchID || user.branchID;
        user.isActive = isActive ?? user.isActive;

        await user.save();

        res.json({
            message:"User Update",
            user
        });
    }catch(error){
        res.status(500).json({message:error.message});
    }
};



//Update Pin

export const updatePin = async(req,res) =>{
    try{
        const{pin} = req.body;
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({message:"Uesr not found"});

        }
        if (!user.userCode){
            return res.status(400).json({message:"UserCode missing in this user. Fix DB first"})
        }
        user.pin = pin; 
        await user.save();
        res.json({message:"PIN updated"});
    }catch(error){
        res.status(500).json({message:error.message});
    }
};


//Delete User 

export const deleteUser = async (req, res) =>{
    try{
        const user = await User.findById(req.params.id);
        if(!user) {
            return res.status(404).json({message:"User not found"});
        }

        await user.deleteOne();

        res.json({message:"User Deleted"});
    }catch(error){
        res.status(500).json({message:error.message});
    } 
};