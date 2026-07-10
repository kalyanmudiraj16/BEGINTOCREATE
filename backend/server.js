console.log("==================================");
console.log("THIS IS THE REAL SERVER.JS");
console.log("__dirname =", __dirname);
console.log("==================================");

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Import Routes
const authRoutes = require("./routes/authRoutes");

// Home Route
app.get("/", (req, res) => {
    res.send("HOME WORKING");
});

// Test Route
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "API TEST WORKING"
    });
});

// Auth Routes
app.use("/api/auth", authRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => {

    console.log("✅ MongoDB Connected");

    app.listen(5000, () => {
        console.log("🚀 Server started on port 5000");
    });

})
.catch((err) => {
    console.log(err);
});