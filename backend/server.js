
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const documentRoutes = require("./routes/documentRoutes");
const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error.message);
    });

// Document API routes
app.use("/api/documents", documentRoutes);

// Authentication API routes
app.use("/api/auth", authRoutes);

//AI API routes
app.use("/api/chat", chatRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("DocuMind-AI Backend is running!");
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(err.status || 500).json({
        message: err.message || "Internal server error"
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
