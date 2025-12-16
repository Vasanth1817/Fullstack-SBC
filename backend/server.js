


const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const connectDB = require("./config/db"); 
const otpRoutes = require("./routes/otpRoutes");
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
// app.use(express.json());

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));


// Suppress strictQuery warning
mongoose.set("strictQuery", true);

// Connect to MongoDB
connectDB(process.env.MONGO_URI);


// ----------------------
// Routes (no /api prefix)
// ----------------------

// Auth routes (register/login)
app.use("/", require("./routes/authRoutes"));
app.use("/", otpRoutes);

// Category routes
app.use("/category", require("./routes/categoryRoutes"));

// Product routes
app.use("/product", require("./routes/productRoutes"));

// User routes
app.use("/user", require("./routes/userRoutes"));

// ----------------------
// Start server
// ----------------------
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
