import React, { createContext, useContext, useState, useEffect } from 'react';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [role, setRole] = useState(() => {
    return localStorage.getItem('role') || null;
  });

  const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const savedUser = localStorage.getItem('user');

  if (savedUser) {
    setUser(JSON.parse(savedUser));
  }

  setLoading(false);
}, []);
const loginAs = (newRole, userData = null, token = null) => {
  setRole(newRole);
  if (newRole) localStorage.setItem('role', newRole);
  
  if (userData) {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('userId', userData.id);
  }

  if (token) {
    localStorage.setItem('token', token);
  }
};

const logout = () => {
  setRole(null);
  setUser(null);
  localStorage.removeItem('role');
  localStorage.removeItem('user');
  localStorage.removeItem('token'); 
  localStorage.removeItem('userId');
  window.location.href = '/'; 
};

  return (
<AuthContext.Provider value={{ role, user, loading, loginAs, logout }}>    
    {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthContext;