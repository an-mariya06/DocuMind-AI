
import { useState, useEffect } from "react";

import {
  User,
  Shield,
  Bell,
  Palette,
  Save,
  Lock
} from "lucide-react";

export default function Settings() {

  // Load saved settings
  const savedSettings = JSON.parse(
    localStorage.getItem("documindSettings") || "{}"
  );

  const [name, setName] = useState(
    savedSettings.name || "My Workspace"
  );

  const [email, setEmail] = useState(
    savedSettings.email || ""
  );

  const [notifications, setNotifications] = useState(
    savedSettings.notifications ?? true
  );

  const [theme, setTheme] = useState(
    savedSettings.theme || "Light"
  );

  const [message, setMessage] = useState("");

  // Apply theme immediately
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme.toLowerCase()
    );
  }, [theme]);

  // Save settings
  const handleSave = () => {

    const settings = {
      name,
      email,
      notifications,
      theme
    };

    localStorage.setItem(
      "documindSettings",
      JSON.stringify(settings)
    );

    setMessage("Your preferences have been saved successfully!");
  };

  return (
    <div className="settings-page">

      <div className="settings-heading">
        <span className="tag">ACCOUNT MANAGEMENT</span>
        <h1>Settings</h1>
        <p>Manage your profile and application preferences.</p>
      </div>

      {/* Profile Settings */}
      <div className="settings-card">

        <div className="settings-card-heading">
          <div className="settings-icon">
            <User size={21} />
          </div>

          <div>
            <h2>Profile Settings</h2>
            <p>Manage your personal information.</p>
          </div>
        </div>

        <div className="settings-form">

          <div className="settings-field">
            <label>Workspace Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter workspace name"
            />
          </div>

          <div className="settings-field">
            <label>Email Address</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

        </div>
      </div>

      {/* Appearance */}
      <div className="settings-card">

        <div className="settings-card-heading">
          <div className="settings-icon">
            <Palette size={21} />
          </div>

          <div>
            <h2>Appearance</h2>
            <p>Choose your preferred application theme.</p>
          </div>
        </div>

        <div className="settings-field">
          <label>Application Theme</label>

          <select
            value={theme}
            onChange={(e) => {
              setTheme(e.target.value);
              setMessage("");
            }}
          >
            <option value="Light">Light</option>
            <option value="Dark">Dark</option>
          </select>
        </div>

      </div>

      {/* Notifications */}
      <div className="settings-card">

        <div className="settings-card-heading">
          <div className="settings-icon">
            <Bell size={21} />
          </div>

          <div>
            <h2>Notifications</h2>
            <p>Manage your notification preferences.</p>
          </div>
        </div>

        <div className="settings-option">

          <div>
            <h3>Enable Notifications</h3>
            <p>Receive updates about your document activities.</p>
          </div>

          <label className="toggle-switch">

            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />

            <span className="toggle-slider"></span>

          </label>

        </div>
      </div>

      {/* Security */}
      <div className="settings-card">

        <div className="settings-card-heading">
          <div className="settings-icon">
            <Shield size={21} />
          </div>

          <div>
            <h2>Security</h2>
            <p>Manage your account security.</p>
          </div>
        </div>

        <div className="security-option">

          <div className="security-icon">
            <Lock size={20} />
          </div>

          <div>
            <h3>Password & Security</h3>
            <p>Login authentication will be available soon.</p>
          </div>

          <span className="coming-soon">Coming soon</span>

        </div>
      </div>

      {/* Save Button */}
      <div className="settings-actions">

        {message && (
          <p className="settings-message">{message}</p>
        )}

        <button
          className="settings-save-btn"
          onClick={handleSave}
        >
          <Save size={17} />
          Save Preferences
        </button>

      </div>

    </div>
  );
}
