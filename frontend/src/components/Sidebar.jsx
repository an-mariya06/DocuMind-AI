
import {
  LayoutDashboard,
  Files,
  MessageSquare,
  Clock,
  Settings,
  Brain,
  LogOut
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (

    <aside className="sidebar">

      <div className="logo">

        <div className="logo-icon">
          <Brain size={24} />
        </div>

        <h2>DocuMind<span> AI</span></h2>

      </div>

      <p className="menu-title">WORKSPACE</p>

      <nav>

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink
          to="/documents"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <Files size={19} />
          My Documents
        </NavLink>

        <NavLink
          to="/chat"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <MessageSquare size={19} />
          AI Assistant
        </NavLink>

        <NavLink
          to="/history"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <Clock size={19} />
          History
        </NavLink>

      </nav>

      <div className="sidebar-bottom">

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <Settings size={19} />
          Settings
        </NavLink>

        {/* User Profile */}

        <div className="profile">

          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          <div className="profile-info">
            <strong>{user?.name || "My Workspace"}</strong>
            <small>{user?.email || "Personal Account"}</small>
          </div>

        </div>

        {/* Logout Button */}

        <button
          className="nav-link logout-btn"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>

      </div>

    </aside>

  );

}
