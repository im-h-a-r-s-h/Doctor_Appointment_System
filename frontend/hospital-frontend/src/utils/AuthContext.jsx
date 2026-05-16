import { createContext, useContext, useState, useEffect } from 'react';
import { decodeJWT } from './jwt.js';

const AuthContext = createContext();

export const AuthProvider = (props) => {
  const { children } = props;
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Load user from token on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      const decoded = decodeJWT(savedToken);
      if (decoded) {
        localStorage.setItem('user', JSON.stringify(decoded));
        setUser(decoded);
        setToken(savedToken);
      }
    }
  }, []);

  const login = (token) => {
    if (token === 'Invalid Credentials') return;
    
    localStorage.setItem('token', token);
    const decoded = decodeJWT(token);
    if (decoded) {
      localStorage.setItem('user', JSON.stringify(decoded));
      setUser(decoded);
      setToken(token);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

