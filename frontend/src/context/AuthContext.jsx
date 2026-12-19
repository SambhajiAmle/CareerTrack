
import { useState, useEffect } from "react";

import { AuthContext } from "./authContextValue";

import {
    loginUser,
    registerUser,
    getCurrentUser
} from "../api/authApi";

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const restoreSession = async () => {

            const token = localStorage.getItem("token");

            try {

                if (token) {
                    const data = await getCurrentUser();
                    setUser(data.user);
                }

            } catch {

                localStorage.removeItem("token");
                setUser(null);

            } finally {

                setLoading(false);

            }
        };

        restoreSession();

    }, []);

    const login = async (credentials) => {

        const data = await loginUser(credentials);

        localStorage.setItem("token", data.token);
        setUser(data.user);

        return data;
    };

    const register = async (userData) => {

        const data = await registerUser(userData);

        localStorage.setItem("token", data.token);
        setUser(data.user);

        return data;
    };

    const logout = () => {

        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                isAuthenticated: Boolean(user)
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
