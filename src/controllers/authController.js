import User from "../models/user.js";
import jwt from "jsonwebtoken";


export const Login = async (req, res) =>{

    const {name,pin} = req.body;

    try{
        const user = await User.findOne({name});

        

        if (!user || !(await user.matchPin(pin))){
            return res.status(401).json({message: "Invalid PIN"});
        }

        const token = jwt.sign(
            {id: user._id, role:user.role, branchID:user.branchID},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}

        );

        res.json({
            token,
            role:user.role,
            branchID: user.branchID,
            name: user.name
        });
    }catch(error){
        res.status(500).json({message: error.message});
    }
};