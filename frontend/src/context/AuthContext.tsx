import { createContext, useContext, useEffect, useState } from 'react';
import { api, setToken } from '../lib/api';
import { AuthResponse } from '../types';

type AuthContextType = {
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setAuthToken] = useState<string | null>(() => localStorage.getItem('authToken'));

  useEffect(() => {
    setToken(token);
  }, [token]);

  const handleAuth = async (path: string, email: string, password: string) => {
    const res = await api.post<AuthResponse>(`/api/auth/${path}`, { email, password });
    setAuthToken(res.data.accessToken);
  };

  const login = (email: string, password: string) => handleAuth('login', email, password);
  const register = (email: string, password: string) => handleAuth('register', email, password);
  const logout = () => setAuthToken(null);

  return (
    <AuthContext.Provider value={{ token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
