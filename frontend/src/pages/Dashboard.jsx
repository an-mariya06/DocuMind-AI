
import {
  Files,
  Brain,
  MessageSquare,
  HardDrive,
  Upload,
  ArrowRight
} from "lucide-react";

import { useRef, useState, useEffect } from "react";
import axios from "axios";

import Header from "../components/Header";
import StatCard from "../components/StatCard";
import DocumentUpload from "../components/DocumentUpload";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {

  const uploadRef = useRef(null);

  const { token } = useAuth();

  const [documents, setDocuments] = useState([]);

  // Fetch documents from MongoDB
  const fetchDocuments = async () => {

    try {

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

      console.error(
        "Error fetching dashboard statistics:",
        error
      );

    }

  };

  // Fetch documents when token is available
  useEffect(() => {

    if (token) {
      fetchDocuments();
    }

  }, [token]);

  // Calculate total documents
  const totalDocuments = documents.length;

  // Calculate total storage in MB
  const totalStorage = documents.reduce(
    (total, document) => total + (document.fileSize || 0),
    0
  );

  const storageInMB = (totalStorage / (1024 * 1024)).toFixed(2);

  // Get recent documents
  const recentDocuments = documents.slice(0, 5);

  return (

    <div className="dashboard">

      <Header />

      {/* Welcome Banner */}

      <div className="welcome-banner">

        <div>

          <span className="tag">AI DOCUMENT INTELLIGENCE</span>

          <h1>
            Your documents, <br />
            understood smarter.
          </h1>

          <p>
            Upload, analyze, summarize and chat with your documents using AI.
          </p>

          <button
            className="primary-btn"
            onClick={() => uploadRef.current?.click()}
          >
            <Upload size={18} /> Upload Document
          </button>

        </div>

        <div className="banner-icon">
          <Brain size={100} strokeWidth={1} />
        </div>

      </div>

      {/* Document Upload */}

      <DocumentUpload
        ref={uploadRef}
        onUploadSuccess={fetchDocuments}
      />

      {/* Dashboard Statistics */}

      <div className="stats-grid">

        <StatCard
          icon={Files}
          title="Total Documents"
          value={totalDocuments}
          description="Documents uploaded"
        />

        <StatCard
          icon={Brain}
          title="AI Summaries"
          value="0"
          description="Summaries generated"
        />

        <StatCard
          icon={MessageSquare}
          title="Questions Asked"
          value="0"
          description="AI interactions"
        />

        <StatCard
          icon={HardDrive}
          title="Storage Used"
          value={`${storageInMB} MB`}
          description="Document storage"
        />

      </div>

      {/* Recent Documents */}

      <div className="section-heading">

        <div>
          <h2>Recent Documents</h2>
          <p>Access your recently uploaded documents.</p>
        </div>

        <button
          className="text-btn"
          onClick={() => window.location.href = "/documents"}
        >
          View all <ArrowRight size={16} />
        </button>

      </div>

      {/* Recent Documents List */}

      <div className="empty-state">

        {recentDocuments.length === 0 ? (

          <>
            <div className="empty-icon">
              <Files size={35} />
            </div>

            <h3>No documents yet</h3>

            <p>Your uploaded documents will appear here.</p>

            <button
              className="secondary-btn"
              onClick={() => uploadRef.current?.click()}
            >
              <Upload size={17} /> Upload your first document
            </button>
          </>

        ) : (

          <div className="recent-documents-list">

            {recentDocuments.map((document) => (

              <div
                className="document-name"
                key={document._id}
              >

                <div className="file-icon">
                  <Files size={19} />
                </div>

                <div>
                  <span>{document.originalName}</span>

                  <p>
                    {document.fileType} · {document.wordCount} words
                  </p>
                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}
