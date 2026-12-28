
import { useState, useEffect } from "react";
import axios from "axios";

import {
  Clock,
  FileText,
  Upload,
  RefreshCw,
  Files
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

export default function History() {

  const { token } = useAuth();

  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch activity history
  const fetchHistory = async () => {

    if (!token) {
      setError("Please login first.");
      setLoading(false);
      return;
    }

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

      setActivities(response.data.documents || []);

    } catch (error) {

      console.error("History error:", error);

      setError(
        error.response?.data?.message ||
        "Unable to load activity history."
      );

    } finally {

      setLoading(false);

    }

  };

  // Load history when token is available
  useEffect(() => {

    if (token) {
      fetchHistory();
    }

  }, [token]);

  return (

    <div className="history-page">

      <div className="history-heading">

        <div>
          <span className="tag">ACTIVITY TRACKER</span>

          <h1>Activity History</h1>

          <p>
            Track your document activities and recent uploads.
          </p>
        </div>

        <button
          className="refresh-btn"
          onClick={fetchHistory}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>

      </div>

      <div className="history-summary">

        <div className="summary-icon">
          <Clock size={25} />
        </div>

        <div>
          <h3>{activities.length}</h3>
          <p>Total Upload Activities</p>
        </div>

      </div>

      <div className="activity-container">

        <div className="activity-title">
          <h2>Recent Activities</h2>
          <span>{activities.length} activities</span>
        </div>

        {loading && (
          <p className="history-message">
            Loading activities...
          </p>
        )}

        {error && (
          <p className="document-error">
            {error}
          </p>
        )}

        {!loading && !error && activities.length === 0 && (

          <div className="history-empty">

            <Files size={40} />

            <h3>No activities yet</h3>

            <p>
              Your document activities will appear here.
            </p>

          </div>

        )}

        {!loading && !error && activities.length > 0 && (

          <div className="activity-list">

            {activities.map((activity) => (

              <div
                className="activity-item"
                key={activity._id}
              >

                <div className="activity-icon">
                  <Upload size={19} />
                </div>

                <div className="activity-details">

                  <h3>Document Uploaded</h3>

                  <p>
                    <FileText size={14} />
                    {activity.originalName}
                  </p>

                  <small>
                    {new Date(
                      activity.uploadDate
                    ).toLocaleString()}
                  </small>

                </div>

                <span className="activity-status">
                  Completed
                </span>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}
