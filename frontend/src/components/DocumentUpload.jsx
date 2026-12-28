
import {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle
} from "react";

import axios from "axios";
import { useAuth } from "../context/AuthContext";

const DocumentUpload = forwardRef(({ onUploadSuccess }, ref) => {

  const { token } = useAuth();

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [documentData, setDocumentData] = useState(null);

  const fileInputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    click: () => fileInputRef.current?.click()
  }));

  const handleUpload = async () => {

    if (!file) {
      setMessage("Please select a document first.");
      return;
    }

    if (!token) {
      setMessage("Please login first.");
      return;
    }

    const formData = new FormData();
    formData.append("document", file);

    try {

      setLoading(true);
      setMessage("");
      setDocumentData(null);

      const response = await axios.post(
        "https://documind-ai-2lly.onrender.com/api/documents/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log("BACKEND RESPONSE:", response.data);

      setMessage(response.data.message);

      setDocumentData({
        filename: response.data.document.originalName,
        wordCount: response.data.document.wordCount,
        fileType: response.data.document.fileType,
        fileSize: response.data.document.fileSize,
        uploadDate: response.data.document.uploadDate,
        extractedText: response.data.extractedText
      });

      // Notify Dashboard after successful upload
      if (onUploadSuccess) {
        onUploadSuccess();
      }

      setFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

    } catch (error) {

      console.error("UPLOAD ERROR:", error);

      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Upload failed."
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="upload-section">

      <h2>Upload Document</h2>

      <p>
        Upload PDF or DOCX documents for document analysis.
      </p>

      <input
        id="document-upload"
        name="document"
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx"
        onChange={(e) => {
          setFile(e.target.files[0] || null);
          setMessage("");
          setDocumentData(null);
        }}
      />

      {file && (
        <p>Selected: {file.name}</p>
      )}

      <button
        onClick={handleUpload}
        disabled={loading}
      >
        {loading ? "Uploading..." : "Upload Document"}
      </button>

      {message && (
        <p>{message}</p>
      )}

      {documentData && (

        <div className="document-result">

          <h3>Document Details</h3>

          <p>
            <strong>File Name:</strong>{" "}
            {documentData.filename}
          </p>

          <p>
            <strong>Word Count:</strong>{" "}
            {documentData.wordCount}
          </p>

          <p>
            <strong>File Type:</strong>{" "}
            {documentData.fileType}
          </p>

          <p>
            <strong>File Size:</strong>{" "}
            {(documentData.fileSize / 1024).toFixed(2)} KB
          </p>

          <p>
            <strong>Upload Date:</strong>{" "}
            {new Date(documentData.uploadDate).toLocaleString()}
          </p>

          <h3>Extracted Document Text</h3>

          <div className="extracted-text">
            {documentData.extractedText}
          </div>

        </div>

      )}

    </div>

  );

});

export default DocumentUpload;
