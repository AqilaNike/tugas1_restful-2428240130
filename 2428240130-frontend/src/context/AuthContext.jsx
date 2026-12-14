import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api from '@/api/axios.js';
import { clearToken, decodeToken, getToken, setToken, tokenMasihBerlaku } from '@/utils/token.js';

const AuthContext = createContext(null);

function tokenAwal() {
  const t = getToken();
  if (t && tokenMasihBerlaku(t)) return t;
  clearToken();
  return null;
}

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(tokenAwal);

  const login = useCallback(async (username, password) => {
    const { data } = await api.post('/auth/login', { username, password });
    setToken(data.token);
    setTokenState(data.token);
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setTokenState(null);
  }, []);

  // Interceptor Axios memicu event ini ketika server membalas 401
  useEffect(() => {
    const onLogout = () => setTokenState(null);
    window.addEventListener('auth:logout', onLogout);
    return () => window.removeEventListener('auth:logout', onLogout);
  }, []);

  const value = useMemo(() => {
    const user = token ? decodeToken(token) : null;
    return { token, user, isLoggedIn: !!user, isAdmin: user?.role === 'admin', login, logout };
  }, [token, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
