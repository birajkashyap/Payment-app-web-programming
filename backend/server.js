import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/connectDB.js";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";

dotenv.config();
connectDB();

const app = express();

// ✅ Parse JSON FIRST
app.use(express.json());

// ✅ CORS
app.use(cors());

// ✅ Debug logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  console.log("Headers:", req.headers);
  console.log("Body:", req.body);
  next();
});

// ✅ Test route
app.get("/ping", (req, res) => {
  res.send("PONG");
});

// ✅ Public routes
app.use("/api", authRoutes);

// ✅ Private routes
app.use("/api", userRoutes);
app.use("/api", transactionRoutes);

const PORT = 5001;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
