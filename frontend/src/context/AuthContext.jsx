import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminApi } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('admin_token');
    } catch {
      return null;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('admin_user');
      if (!saved) return null;
      return JSON.parse(saved);
    } catch (e) {
      // If corrupted or non-JSON string in localStorage, clear it safely
      try {
        localStorage.removeItem('admin_user');
      } catch {}
      return null;
    }
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      let storedToken = null;
      try {
        storedToken = localStorage.getItem('admin_token');
      } catch {}

      if (storedToken) {
        try {
          const res = await adminApi.getMe();
          if (res.success && res.data?.user) {
            setUser(res.data.user);
          }
        } catch (err) {
          // Token invalid or expired
          logout();
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (username, password) => {
    const res = await adminApi.login({ username, password });
    if (res.success && res.data?.token) {
      try {
        localStorage.setItem('admin_token', res.data.token);
        localStorage.setItem('admin_user', JSON.stringify(res.data.user));
      } catch {}
      setToken(res.data.token);
      setUser(res.data.user);
      return res.data;
    }
    throw new Error(res.message || 'Login failed');
  };

  const logout = async () => {
    try {
      await adminApi.logout();
    } catch (e) {
      // Ignore network errors on logout
    }
    try {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
    } catch {}
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated: !!token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
