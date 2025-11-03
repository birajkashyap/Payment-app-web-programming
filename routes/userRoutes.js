import express from "express";
import auth from "../middleware/auth.js";
import { getUser, getHistory } from "../controllers/userController.js";

const router = express.Router();
router.get("/user", auth, getUser);
router.get("/history", auth, getHistory);

export default router;
