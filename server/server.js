const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

// Routes
const incomeRoutes = require("./routes/incomeRoutes");
const authRoutes = require("./routes/authRoutes");

// Middlewares
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected");
})
.catch((error) => {
    console.log(error);
});

// API routes
app.use("/income", incomeRoutes);
app.use("/auth", authRoutes);

// Test route
app.get("/", (req,res)=>{
    res.send("Server running...");
});

// Server start
app.listen(5000,()=>{
    console.log("Server started on port 5000");
});