
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Brain, User, Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {

        e.preventDefault();

        setMessage("");

        if (password.length < 6) {
            setMessage("Password must contain at least 6 characters!");
            return;
        }

        if (password !== confirmPassword) {
            setMessage("Passwords do not match!");
            return;
        }

        setLoading(true);

        try {

            const response = await axios.post(
                "https://documind-ai-2lly.onrender.com/api/auth/register",
                {
                    name,
                    email,
                    password
                }
            );

            alert(response.data.message);

            navigate("/login");

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Registration failed. Please try again."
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

                    <p>Create your account to get started.</p>

                </div>

                <form onSubmit={handleRegister}>

                    <div className="auth-input-group">

                        <label>Full Name</label>

                        <div className="auth-input-wrapper">

                            <User size={18} />

                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />

                        </div>

                    </div>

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
                                placeholder="Create a password"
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

                    <div className="auth-input-group">

                        <label>Confirm Password</label>

                        <div className="auth-input-wrapper">

                            <Lock size={18} />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />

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
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <p className="auth-footer">

                    Already have an account?

                    <Link to="/login"> Login</Link>

                </p>

            </div>

        </div>

    );

}
