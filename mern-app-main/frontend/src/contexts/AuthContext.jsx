import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem('token') || '');

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = (userData, authToken) => {
    console.log(' login() received:', { userData, authToken }); 
    setUser(userData);
    setToken(authToken);
  };
  

  const logout = () => {
    setUser(null);
    setToken('');
  };
  console.log('AuthContext current state:', { user, token }); 


  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
        
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
