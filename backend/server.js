
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const documentRoutes = require("./routes/documentRoutes");
const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/documents", documentRoutes);
app.use("/api/auth", authRoutes);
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

// Server configuration
const PORT = process.env.PORT || 5000;

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error.message);
        process.exit(1);
    });
