
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Brain, Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function Login() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {

            const response = await axios.post(
                "https://documind-ai-2lly.onrender.com/api/auth/login",
                {
                    email,
                    password
                }
            );

            const { token, user } = response.data;

            login(user, token);

            navigate("/");

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-logo">
                    <div className="auth-logo-icon">
                        <Brain size={30} />
                    </div>

                    <h1>DocuMind-AI</h1>
                    <p>Welcome back! Sign in to continue.</p>
                </div>

                <form onSubmit={handleLogin}>

                    <div className="auth-input-group">

                        <label>Email Address</label>

                        <div className="auth-input-wrapper">
                            <Mail size={18} />

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                    </div>

                    <div className="auth-input-group">

                        <label>Password</label>

                        <div className="auth-input-wrapper">
                            <Lock size={18} />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>

                        </div>

                    </div>

                    {message && (
                        <p className="auth-error">{message}</p>
                    )}

                    <button
                        type="submit"
                        className="auth-button"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Login"}
                    </button>

                </form>

                <p className="auth-footer">
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>

            </div>

        </div>

    );

}

