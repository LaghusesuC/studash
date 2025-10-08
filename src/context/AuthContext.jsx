import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@example.com",
    role: "student",
    avatar: "https://via.placeholder.com/40"
  });

  const login = (email, password) => {
    // Simulate login
    if (email && password) {
      setUser({ name: "John Doe", email, role: "student", avatar: "https://via.placeholder.com/40" });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);