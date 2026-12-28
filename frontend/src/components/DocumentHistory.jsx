
import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

import {
    Search,
    RefreshCw,
    FileText,
    Files
} from "lucide-react";

export default function DocumentHistory() {

    const { token } = useAuth();

    const [documents, setDocuments] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch documents from backend
    const fetchDocuments = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await axios.get(
                "https://documind-ai-2lly.onrender.com/api/documents",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setDocuments(response.data.documents || []);

        } catch (error) {

            console.error("Error fetching documents:", error);

            setError(
                error.response?.data?.message ||
                "Failed to load documents."
            );

        } finally {

            setLoading(false);

        }

    };

    // Load documents when page opens
    useEffect(() => {
        if (token) {
            fetchDocuments();
        }
    }, [token]);

    // Search documents
    const filteredDocuments = documents.filter((document) =>
        document.originalName
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    // Format file size
    const formatFileSize = (size) => {

        if (size < 1024) {
            return size + " Bytes";
        }

        if (size < 1024 * 1024) {
            return (size / 1024).toFixed(2) + " KB";
        }

        return (size / (1024 * 1024)).toFixed(2) + " MB";

    };

    return (

        <div className="documents-page">

            <div className="documents-heading">

                <div>
                    <span className="tag">DOCUMENT MANAGEMENT</span>

                    <h1>My Documents</h1>

                    <p>
                        Manage and access all your uploaded documents.
                    </p>
                </div>

                <button
                    className="refresh-btn"
                    onClick={fetchDocuments}
                    disabled={loading}
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>

            </div>

            <div className="document-summary">

                <div className="summary-icon">
                    <Files size={25} />
                </div>

                <div>
                    <h3>{documents.length}</h3>
                    <p>Total Documents</p>
                </div>

            </div>

            <div className="document-search">

                <Search size={19} />

                <input
                    type="text"
                    placeholder="Search documents by filename..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="documents-table-container">

                <div className="table-heading">
                    <h2>All Documents</h2>
                    <span>{filteredDocuments.length} documents</span>
                </div>

                {loading && (
                    <p className="document-message">
                        Loading documents...
                    </p>
                )}

                {error && (
                    <p className="document-error">
                        {error}
                    </p>
                )}

                {!loading && !error && filteredDocuments.length === 0 && (

                    <div className="document-empty">

                        <FileText size={40} />

                        <h3>
                            {search
                                ? "No matching documents"
                                : "No documents uploaded yet"}
                        </h3>

                        <p>
                            {search
                                ? "Try searching with another filename."
                                : "Your uploaded documents will appear here."}
                        </p>

                    </div>

                )}

                {!loading && !error && filteredDocuments.length > 0 && (

                    <table className="documents-table">

                        <thead>
                            <tr>
                                <th>Document Name</th>
                                <th>Type</th>
                                <th>Size</th>
                                <th>Word Count</th>
                                <th>Upload Date</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredDocuments.map((document) => (

                                <tr key={document._id}>

                                    <td>
                                        <div className="document-name">

                                            <div className="file-icon">
                                                <FileText size={19} />
                                            </div>

                                            <span>
                                                {document.originalName}
                                            </span>

                                        </div>
                                    </td>

                                    <td>
                                        <span className="file-type">
                                            {document.fileType}
                                        </span>
                                    </td>

                                    <td>
                                        {formatFileSize(document.fileSize)}
                                    </td>

                                    <td>
                                        {document.wordCount}
                                    </td>

                                    <td>
                                        {new Date(
                                            document.uploadDate
                                        ).toLocaleDateString()}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

            </div>

        </div>

    );

}
