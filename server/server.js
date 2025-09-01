// server.js (single file use kar lo, chahe naam app.js ya server.js rakh lo)
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import reviews from "./reviews.route.js";
import connectDB from "./connectdb.js";

const app = express();
const port = process.env.PORT || 3000

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/v1/reviews", reviews);
app.use("*", (req, res) => res.status(404).json({ error: "not found" }));

// database + server start
const startServer = async () => {
  try {
    await connectDB();  // DB connect
    app.listen(process.env.PORT || 3000, () => {
      console.log(`🚀 Server running on port ${process.env.PORT || 3000}`);
    });
  } catch (err) {
    console.error("❌ Failed to connect DB", err);
    process.exit(1);
  }
};

startServer();
