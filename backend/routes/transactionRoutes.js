import express from "express";
import auth from "../middleware/auth.js";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

const router = express.Router();

// Send money
router.post("/send", auth, async (req, res) => {
  const { recipientEmail, amount, memo } = req.body;

  const sender = await User.findById(req.user.id);
  const recipient = await User.findOne({ email: recipientEmail });

  if (!recipient)
    return res.status(404).json({ message: "Recipient not found" });
  if (sender.balance < amount)
    return res.status(400).json({ message: "Insufficient funds" });

  sender.balance -= amount;
  recipient.balance += amount;

  await sender.save();
  await recipient.save();

  await Transaction.create({
    user: sender._id,
    type: "debit",
    description: `Transfer to ${recipient.name}`,
    amount,
    memo,
  });

  await Transaction.create({
    user: recipient._id,
    type: "credit",
    description: `Received from ${sender.name}`,
    amount,
    memo,
  });

  res.json({ message: "Transfer successful" });
});

export default router;
