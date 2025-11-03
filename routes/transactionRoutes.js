import express from "express";
import auth from "../middleware/auth.js";
import { sendMoney } from "../controllers/transactionController.js";

const router = express.Router();
router.post("/send", auth, sendMoney);

export default router;
