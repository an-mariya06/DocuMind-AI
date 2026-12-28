
const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        filename: {
            type: String,
            required: true
        },

        originalName: {
            type: String,
            required: true
        },

        fileType: {
            type: String,
            required: true
        },

        wordCount: {
            type: Number,
            required: true
        },

        fileSize: {
            type: Number,
            required: true
        },

        // Store extracted document text
        extractedText: {
            type: String,
            required: true
        },

        uploadDate: {
            type: Date,
            default: Date.now
        }
    }
);

module.exports = mongoose.model("Document", documentSchema);
