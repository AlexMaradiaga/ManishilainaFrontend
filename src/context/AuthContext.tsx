import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { INITIAL_USERS } from '../mock/companies.mock';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  switchUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('manishilaina_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_USERS[0];
      }
    }
    return INITIAL_USERS[0]; // Default logged in as Alejandro Silva (Admin) for convenient demo review
  });

  const isAuthenticated = !!user;

  useEffect(() => {
    if (user) {
      localStorage.setItem('manishilaina_user', JSON.stringify(user));
      localStorage.setItem('manishilaina_token', 'demo_jwt_token_for_laravel_' + user.id);
    } else {
      localStorage.removeItem('manishilaina_user');
      localStorage.removeItem('manishilaina_token');
    }
  }, [user]);

  const login = async (email: string, pass: string): Promise<boolean> => {
    // Check in users
    const matched = INITIAL_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (matched || (email && pass)) {
      const activeUser = matched || {
        id: 'u-custom',
        name: email.split('@')[0],
        email,
        role: 'admin' as const,
        status: 'active' as const,
        lastLogin: 'Ahora',
      };
      setUser(activeUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const switchUser = (userId: string) => {
    const target = INITIAL_USERS.find(u => u.id === userId);
    if (target) {
      setUser(target);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, switchUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
