
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("documindUser");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [token, setToken] = useState(() => {
        return localStorage.getItem("documindToken") || null;
    });

    // Login function
    const login = (userData, authToken) => {

        setUser(userData);
        setToken(authToken);

        localStorage.setItem(
            "documindUser",
            JSON.stringify(userData)
        );

        localStorage.setItem(
            "documindToken",
            authToken
        );

    };

    // Logout function
    const logout = () => {

        setUser(null);
        setToken(null);

        localStorage.removeItem("documindUser");
        localStorage.removeItem("documindToken");

    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                isAuthenticated: Boolean(token && user)
            }}
        >
            {children}
        </AuthContext.Provider>
    );

}

// Custom hook
export function useAuth() {
    return useContext(AuthContext);
}
