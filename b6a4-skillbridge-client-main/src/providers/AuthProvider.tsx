"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode'; // Using jwt-decode to extract info from the token

interface User {
  id: string;
  email: string;
  role: 'STUDENT' | 'TUTOR' | 'ADMIN';
  name: string | null;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// A helper function to handle token decoding and storage
const setSession = (token: string | null): User | null => {
  if (token) {
    localStorage.setItem('skillbridge-token', token);
    const decoded = jwtDecode<{ userId: string; email: string; role: 'STUDENT' | 'TUTOR' | 'ADMIN'; name: string | null; }>(token);
    return { id: decoded.userId, email: decoded.email, role: decoded.role, name: decoded.name };
  } else {
    localStorage.removeItem('skillbridge-token');
    return null;
  }
};


export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This effect runs once on mount to initialize auth state from localStorage
    try {
      const token = localStorage.getItem('skillbridge-token');
      if (token) {
        const sessionUser = setSession(token);
        setUser(sessionUser);
      }
    } catch (error) {
      console.error("Failed to initialize auth state:", error);
      setSession(null); // Clear session if token is invalid
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = (token: string) => {
    const sessionUser = setSession(token);
    setUser(sessionUser);
  };

  const logout = () => {
    setSession(null);
    setUser(null);
    // Optionally, redirect to home or login page
    window.location.href = '/login';
  };

  const contextValue = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
