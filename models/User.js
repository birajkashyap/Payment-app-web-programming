import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  balance: { type: Number, default: 1000 },
  joinedDate: { type: Date, default: Date.now },
});

export default mongoose.model("User", userSchema);
