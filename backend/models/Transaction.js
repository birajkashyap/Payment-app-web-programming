import mongoose from "mongoose";

const txSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  type: String,
  description: String,
  amount: Number,
  memo: String,
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Transaction", txSchema);
