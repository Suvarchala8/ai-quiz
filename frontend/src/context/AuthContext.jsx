import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getMe } from '../services/authService';
import { saveToStorage, getFromStorage, removeFromStorage } from '../utils/helpers';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(() => getFromStorage('user'));
  const [token,   setToken]   = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // Verify token on mount
  useEffect(() => {
    const verify = async () => {
      if (!token) { setLoading(false); return; }
      try {
        const { data } = await getMe();
        setUser(data.user);
        saveToStorage('user', data.user);
      } catch {
        setUser(null);
        setToken(null);
        removeFromStorage('user');
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, []); // run once on mount only

  const signIn = useCallback((userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    saveToStorage('user', userData);
    localStorage.setItem('token', authToken);
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    setToken(null);
    removeFromStorage('user');
    localStorage.removeItem('token');
  }, []);

  const value = {
    user,
    token,
    loading,
    signIn,
    signOut,
    isAuthenticated: !!token,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used inside AuthProvider');
  return ctx;
};

export default AuthContext;