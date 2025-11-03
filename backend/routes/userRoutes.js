import express from "express";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Get user profile
router.get("/user", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json(user);
});

// History
router.get("/history", auth, async (req, res) => {
  const tx = await Transaction.find({ user: req.user.id }).sort({ date: -1 });
  res.json(tx);
});

export default router;
