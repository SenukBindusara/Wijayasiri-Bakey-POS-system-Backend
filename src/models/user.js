import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    pin: { type: String, required: true },
    role: { type: String, default: "cashier" },
    branchID: { type: String, default: "main" },
    isActive: { type: Boolean, default: true },
    userCode:{type:String, required:true, unique:true}
  },
  { timestamps: true },
);

// 🔐 HASH PIN BEFORE SAVE
userSchema.pre("save", async function () {
  if (!this.isModified("pin")) return ;
  this.pin = await bcrypt.hash(this.pin, 10);
  
});

// 🔑 COMPARE PIN METHOD
userSchema.methods.matchPin = async function (enteredPin) {
  return await bcrypt.compare(enteredPin, this.pin);
};

export default mongoose.model("User", userSchema);
