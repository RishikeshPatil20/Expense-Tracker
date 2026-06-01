import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
    title:{
        type : String,
        required:true,
        trim:true,
    },
    amount:{
        type:Number,
        required:true,
    },
    type:{
        type:String,
        enum:["income","expense"],
        required:true,
    },
},
{
    timestamps:true,
});

const Transaction = mongoose.model(
  "Transaction",
  transactionSchema
);
export default Transaction;