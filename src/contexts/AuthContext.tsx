import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  login as loginAPI, 
  register as registerAPI, 
  getUserLogged, 
  getAccessToken, 
  putAccessToken 
// @ts-ignore
} from '../utils/network-data.js';

// User interface
interface User {
  id: string;
  name: string;
  email: string;
}

// Auth result interfaces
interface AuthResult {
  success: boolean;
  message?: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

// Auth context type
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (name: string, email: string, password: string) => Promise<AuthResult>;
  logout: () => void;
}

// Provider props
interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Check if user is logged in on app start
  useEffect(() => {
    const checkAuthStatus = async (): Promise<void> => {
      const accessToken = getAccessToken();
      
      if (accessToken) {
        try {
          const { error, data } = await getUserLogged();
          if (!error && data) {
            setUser(data as User);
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

  const login = async (email: string, password: string): Promise<AuthResult> => {
    try {
      const { error, data } = await loginAPI({ email, password });
      
      if (!error && data) {
        putAccessToken(data.accessToken);
        
        // Get user data after successful login
        const userResult = await getUserLogged();
        if (!userResult.error && userResult.data) {
          setUser(userResult.data as User);
          return { success: true };
        }
      }
      
      return { success: false, message: 'Login failed. Please check your credentials.' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const register = async (name: string, email: string, password: string): Promise<AuthResult> => {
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

  const logout = (): void => {
    localStorage.removeItem('accessToken');
    setUser(null);
  };

  const value: AuthContextType = {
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