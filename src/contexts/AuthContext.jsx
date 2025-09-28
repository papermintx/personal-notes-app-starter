import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  login as loginAPI, 
  register as registerAPI, 
  getUserLogged, 
  getAccessToken, 
  putAccessToken 
} from '../utils/network-data.js';

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is logged in on app start
  useEffect(() => {
    const checkAuthStatus = async () => {
      const accessToken = getAccessToken();
      
      if (accessToken) {
        try {
          const { error, data } = await getUserLogged();
          if (!error && data) {
            setUser(data);
          } else {
            // Invalid token, remove it
            localStorage.removeItem('accessToken');
          }
        } catch (error) {
          console.error('Auth check failed:', error);
          localStorage.removeItem('accessToken');
        }
      }
      
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = async (email, password) => {
    try {
      const { error, data } = await loginAPI({ email, password });
      
      if (!error && data) {
        putAccessToken(data.accessToken);
        
        // Get user data after successful login
        const userResult = await getUserLogged();
        if (!userResult.error && userResult.data) {
          setUser(userResult.data);
          return { success: true };
        }
      }
      
      return { success: false, message: 'Login failed. Please check your credentials.' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const register = async (name, email, password) => {
    try {
      const { error } = await registerAPI({ name, email, password });
      
      if (!error) {
        return { success: true, message: 'Registration successful! Please login.' };
      }
      
      return { success: false, message: 'Registration failed. Please try again.' };
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};