import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

export const getUser = async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json(user);
};

export const getHistory = async (req, res) => {
  const tx = await Transaction.find({ user: req.user.id }).sort({ date: -1 });
  res.json(tx);
};
