import React, { createContext, useState, useEffect, useContext } from 'react';
import { User, AuthState, LoginCredentials } from '../types/auth.type';
import { authRepository } from '../database/auth.repository';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: true,
  });

  useEffect(() => {
    loadAuthState();
  }, []);

  const loadAuthState = async () => {
    try {
      const storedUser = await authRepository.getSession();
      if (storedUser) {
        setState({
          isAuthenticated: true,
          user: storedUser,
          isLoading: false,
        });
      } else {
        setState(prev => ({ ...prev, isLoading: false }));
      }
    } catch (error) {
      console.error('Failed to load auth state:', error);
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const login = async (credentials: LoginCredentials) => {
    const user = await authRepository.login(credentials);
    if (user) {
      await authRepository.saveSession(user);
      setState({
        isAuthenticated: true,
        user,
        isLoading: false,
      });
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const register = async (credentials: LoginCredentials) => {
    await authRepository.register(credentials);
    await login(credentials);
  };

  const logout = async () => {
    await authRepository.clearSession();
    setState({
      isAuthenticated: false,
      user: null,
      isLoading: false,
    });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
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
