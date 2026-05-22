import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  admin: AdminUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  googleLogin: (credential: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('tracex_admin_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/admin/me');
        setAdmin(response.data);
      } catch (error) {
        console.error('Session verification failed, logging out:', error);
        logout();
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, [token]);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const response = await api.post('/admin/login', { email, password });
      const { token: receivedToken, admin: adminData } = response.data;
      localStorage.setItem('tracex_admin_token', receivedToken);
      setToken(receivedToken);
      setAdmin(adminData);
    } catch (error: any) {
      logout();
      throw new Error(error.response?.data?.error || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async (credential: string) => {
    setLoading(true);
    try {
      const response = await api.post('/admin/google-login', { credential });
      const { token: receivedToken, admin: adminData } = response.data;
      localStorage.setItem('tracex_admin_token', receivedToken);
      setToken(receivedToken);
      setAdmin(adminData);
    } catch (error: any) {
      logout();
      throw new Error(error.response?.data?.error || 'Google Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('tracex_admin_token');
    setToken(null);
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, token, loading, login, googleLogin, logout }}>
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
