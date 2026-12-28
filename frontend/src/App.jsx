
import { useEffect } from "react";
import Chat from "./pages/Chat";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet
} from "react-router-dom";

// Components
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import DocumentHistory from "./components/DocumentHistory";

// Pages
import History from "./pages/History";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Authentication
import { AuthProvider, useAuth } from "./context/AuthContext";

import "./App.css";

// Initialize saved theme
function ThemeInitializer() {

  useEffect(() => {

    const savedSettings = JSON.parse(
      localStorage.getItem("documindSettings") || "{}"
    );

    const theme = savedSettings.theme || "Light";

    document.documentElement.setAttribute(
      "data-theme",
      theme.toLowerCase()
    );

  }, []);

  return null;
}

// Protect pages from unauthenticated users
function ProtectedLayout() {

  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (

    <div className="app-layout">

      <Sidebar />

      <main className="main-content">
        <Outlet />
      </main>

    </div>

  );

}

// Redirect logged-in users away from login/register
function PublicOnly({ children }) {

  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;

}

function App() {

  return (

    <AuthProvider>

      <BrowserRouter>

        <ThemeInitializer />

        <Routes>

          {/* Login Page */}
          <Route
            path="/login"
            element={
              <PublicOnly>
                <Login />
              </PublicOnly>
            }
          />

          {/* Registration Page */}
          <Route
            path="/register"
            element={
              <PublicOnly>
                <Register />
              </PublicOnly>
            }
          />

          {/* Protected Pages */}
          <Route element={<ProtectedLayout />}>

            <Route path="/" element={<Dashboard />} />

            <Route
              path="/documents"
              element={<DocumentHistory />}
            />

            <Route path="chat" element={<Chat />} />

            <Route path="/history" element={<History />} />

            <Route path="/settings" element={<Settings />} />

          </Route>

          {/* Invalid URL */}
          <Route
            path="*"
            element={
              <div className="page-content">
                <h2>404 - Page Not Found</h2>
                <p>The page you are looking for does not exist.</p>
              </div>
            }
          />

        </Routes>

      </BrowserRouter>

    </AuthProvider>

  );

}

export default App;
