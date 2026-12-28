
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const Document = require("../models/Document");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Upload folder
const uploadFolder = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder, { recursive: true });
}

// Multer storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadFolder);
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() + path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    }
});

// File upload configuration
const upload = multer({
    storage: storage,

    limits: {
        fileSize: 10 * 1024 * 1024
    },

    fileFilter: (req, file, cb) => {
        const allowedTypes = [".pdf", ".docx"];
        const extension = path.extname(file.originalname).toLowerCase();

        if (allowedTypes.includes(extension)) {
            cb(null, true);
        } else {
            cb(new Error("Only PDF and DOCX files are allowed."));
        }
    }
});

// ========================================
// Upload and save document
// ========================================

router.post(
    "/upload",
    authMiddleware,
    upload.single("document"),
    async (req, res) => {

        let filePath;

        try {

            if (!req.file) {
                return res.status(400).json({
                    message: "Please select a document."
                });
            }

            filePath = req.file.path;

            const extension = path.extname(
                req.file.originalname
            ).toLowerCase();

            let extractedText = "";

            // Extract text from PDF
            if (extension === ".pdf") {

                const dataBuffer = fs.readFileSync(filePath);
                const pdfData = await pdfParse(dataBuffer);

                extractedText = pdfData.text;

            }

            // Extract text from DOCX
            else if (extension === ".docx") {

                const result = await mammoth.extractRawText({
                    path: filePath
                });

                extractedText = result.value;

            }

            // Check extracted text
            if (!extractedText.trim()) {

                fs.unlinkSync(filePath);

                return res.status(422).json({
                    message: "No readable text found in the document."
                });

            }

            // Calculate word count
            const wordCount = extractedText.trim().split(/\s+/).length;

            // Save document details in MongoDB
            const newDocument = new Document({

            userId: req.userId,
            filename: req.file.filename,
            originalName: req.file.originalname,
            fileType: extension.replace(".", "").toUpperCase(),
            wordCount: wordCount,
            fileSize: req.file.size,

            // Save extracted text in MongoDB
            extractedText: extractedText});

            // Debugging: Check logged-in user ID
            console.log("UPLOAD USER ID:", req.userId);

            await newDocument.save();

            console.log("DOCUMENT SAVED:", newDocument._id);

            res.status(200).json({

                message: "Document uploaded and saved successfully!",
                document: newDocument,
                extractedText: extractedText

            });

        } catch (error) {

            console.error("Document processing error:", error);

            if (filePath && fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }

            res.status(500).json({
                message: "Document processing failed."
            });

        }

    }
);

// ========================================
// Get logged-in user's documents
// ========================================

router.get("/", authMiddleware, async (req, res) => {

    try {

        // Debugging: Check logged-in user ID
        console.log("FETCH USER ID:", req.userId);

        const documents = await Document.find({
            userId: req.userId
        }).sort({
            uploadDate: -1
        });

        console.log("DOCUMENTS FOUND:", documents.length);

        res.status(200).json({

            message: "Documents fetched successfully!",
            documents: documents

        });

    } catch (error) {

        console.error("Error fetching documents:", error);

        res.status(500).json({
            message: "Failed to fetch documents."
        });

    }

});

// Export routes
module.exports = router;
