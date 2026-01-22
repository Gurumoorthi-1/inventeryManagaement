import React, { createContext, useContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    const register = async (username, password) => {
        try {
            const response = await fetch('http://localhost:8080/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            if (response.ok) {
                return { success: true };
            } else {
                const message = await response.text();
                return { success: false, message };
            }
        } catch (error) {
            return { success: false, message: 'Registration failed. Please try again.' };
        }
    };

    const login = async (username, password) => {
        try {
            const response = await fetch('http://localhost:8080/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            if (response.ok) {
                const data = await response.json();
                // If backend returns { message, username }, we construct a user object
                const userData = data.user || { username: data.username };
                setUser(userData);
                setIsAuthenticated(true);
                localStorage.setItem('currentUser', JSON.stringify(userData));
                return { success: true };
            } else {
                const message = await response.text();
                return { success: false, message };
            }
        } catch (error) {
            return { success: false, message: 'Login failed. Please check your connection.' };
        }
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('currentUser');
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, loading, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
};
