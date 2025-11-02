import express from "express";
import mongoose from "mongoose";
import cors from "cors";


// Import DB connection file
import connectDB from "./config/db.js";

// Initialize express app FIRST ✅
const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());

// Connect Database
connectDB();

// ✅ Test Route
app.get("/", (req, res) => {
    res.send("Server is running ✅");
});

// Start Server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));