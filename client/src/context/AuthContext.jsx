import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [balance, setBalance] = useState(0);

  const isAuthed = Boolean(token);

  const refreshMe = async () => {
    const res = await api.get('/profile/me');
    setUser({ email: res.data.email });
    setBalance(res.data.balance);
  };

  useEffect(() => {
    if (!isAuthed) return;
    refreshMe().catch(() => {
      // token stale
      localStorage.removeItem('token');
      setToken('');
      setUser(null);
      setBalance(0);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    setUser(res.data.user);
    setBalance(res.data.user.balance);
  };

  const register = async (email, password) => {
    const res = await api.post('/auth/register', { email, password });
    localStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    setUser(res.data.user);
    setBalance(res.data.user.balance);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
    setBalance(0);
  };

  const updateBalance = async () => {
    await refreshMe();
  };

  const value = useMemo(
    () => ({ token, user, balance, isAuthed, login, register, logout, updateBalance }) ,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [token, user, balance]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

