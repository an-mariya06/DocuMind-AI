
import { useState, useEffect } from "react";
import axios from "axios";

import {
  Brain,
  Send,
  User,
  FileText,
  Sparkles,
  ChevronDown
} from "lucide-react";

import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";

export default function Chat() {

  const { token } = useAuth();

  const [documents, setDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState("");

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);
  const [fetchingDocuments, setFetchingDocuments] = useState(true);

  // Fetch uploaded documents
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

      console.error("Error fetching documents:", error);

    } finally {

      setFetchingDocuments(false);

    }

  };

  useEffect(() => {

    if (token) {
      fetchDocuments();
    }

  }, [token]);

  // Send message
  const handleSend = async () => {

    if (!message.trim() || loading) return;

    if (!selectedDocument) {
      alert("Please select a document first.");
      return;
    }

    const userMessage = message.trim();

    setMessages((previous) => [
      ...previous,
      { text: userMessage, sender: "user" }
    ]);

    setMessage("");
    setLoading(true);

    try {

      const response = await axios.post(
        "https://documind-ai-2lly.onrender.com/api/chat",
        {
          message: userMessage,
          documentId: selectedDocument
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessages((previous) => [
        ...previous,
        {
          text: response.data.answer,
          sender: "ai"
        }
      ]);

    } catch (error) {

      setMessages((previous) => [
        ...previous,
        {
          text: error.response?.data?.message ||
            "Unable to connect to the chat server.",
          sender: "ai"
        }
      ]);

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="dashboard">

      <Header />

      <div className="section-heading">
        <div>
          <h2>AI Assistant</h2>
          <p>Ask questions and interact with your documents.</p>
        </div>
      </div>

      <div className="chat-container">

        {/* Chat Header */}

        <div className="chat-header">

          <div className="chat-ai-icon">
            <Brain size={25} />
          </div>

          <div>
            <h3>DocuMind AI</h3>
            <p>Your intelligent document assistant</p>
          </div>

          <span className="chat-status">Online</span>

        </div>

        {/* Document Selector */}

        <div className="document-selector">

          <div className="selector-label">
            <FileText size={18} />
            <span>Select a document</span>
          </div>

          <div className="select-wrapper">

            <select
              value={selectedDocument}
              onChange={(e) => setSelectedDocument(e.target.value)}
              disabled={fetchingDocuments || documents.length === 0}
            >

              <option value="">
                {fetchingDocuments
                  ? "Loading documents..."
                  : documents.length === 0
                    ? "No documents uploaded"
                    : "Choose a document"}
              </option>

              {documents.map((doc) => (

                <option key={doc._id} value={doc._id}>
                  {doc.originalName} ({doc.fileType})
                </option>

              ))}

            </select>

            <ChevronDown size={18} />

          </div>

        </div>

        {/* Chat Messages */}

        <div className="chat-messages">

          {messages.length === 0 ? (

            <div className="chat-welcome">

              <div className="welcome-ai-icon">
                <Sparkles size={30} />
              </div>

              <h2>How can I help you?</h2>

              <p>
                Select a document and ask questions
                about its contents.
              </p>

              <div className="suggestion-list">

                <div onClick={() => setMessage("Summarize my document")}>
                  <FileText size={18} />
                  Summarize my document
                </div>

                <div onClick={() => setMessage("Explain the main topics")}>
                  <Brain size={18} />
                  Explain the main topics
                </div>

              </div>

            </div>

          ) : (

            messages.map((msg, index) => (

              <div
                className={`chat-message ${msg.sender}`}
                key={index}
              >

                <div className="message-icon">

                  {msg.sender === "user" ? (
                    <User size={18} />
                  ) : (
                    <Brain size={18} />
                  )}

                </div>

                <div className="message-content">
                  {msg.text}
                </div>

              </div>

            ))

          )}

          {loading && (

            <div className="chat-message ai">

              <div className="message-icon">
                <Brain size={18} />
              </div>

              <div className="message-content">
                Thinking...
              </div>

            </div>

          )}

        </div>

        {/* Message Input */}

        <div className="chat-input-area">

          <input
            type="text"
            placeholder="Ask something about your document..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
          />

          <button
            className="chat-send-btn"
            onClick={handleSend}
            disabled={!message.trim() || loading}
          >
            <Send size={19} />
          </button>

        </div>

        <p className="chat-disclaimer">
          Select a document to start your conversation.
        </p>

      </div>

    </div>

  );

}
