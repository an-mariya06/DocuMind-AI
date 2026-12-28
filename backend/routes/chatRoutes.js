
const express = require("express");
const router = express.Router();

const Document = require("../models/Document");
const authMiddleware = require("../middleware/authMiddleware");
const generateAnswer = require("../services/aiService");

// Chat API
router.post("/", authMiddleware, async (req, res) => {

    try {

        const { message, documentId } = req.body;

        // Check question
        if (!message || !message.trim()) {
            return res.status(400).json({
                message: "Please enter a question."
            });
        }

        // Check document selection
        if (!documentId) {
            return res.status(400).json({
                message: "Please select a document."
            });
        }

        // Find selected document
        const document = await Document.findOne({
            _id: documentId,
            userId: req.userId
        });

        if (!document) {
            return res.status(404).json({
                message: "Document not found."
            });
        }

        // Check extracted text
        if (!document.extractedText) {
            return res.status(400).json({
                message: "No extracted text found. Please upload the document again."
            });
        }

        // Generate answer using AI service
        const answer = generateAnswer(
            message,
            document.extractedText
        );

        // Send response
        res.status(200).json({
            success: true,
            documentName: document.originalName,
            question: message,
            answer: answer
        });

    } catch (error) {

        console.error("Chat error:", error);

        res.status(500).json({
            message: "Chat server error."
        });

    }

});

module.exports = router;
