import React from 'react';
// @ts-ignore
import { useAuth } from '../contexts/AuthContext.jsx';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  fallback 
}) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '200px',
        color: 'var(--on-background)' 
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="auth-required" style={{ 
        textAlign: 'center', 
        padding: '3rem 2rem',
        maxWidth: '600px',
        margin: '2rem auto' 
      }}>
        {fallback || (
          <>
            <h2 className="text-2xl font-bold mb-4">Authentication Required</h2>
            <p style={{ color: 'var(--on-background-grey)', marginBottom: '2rem' }}>
              You need to be logged in to access this page.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <a 
                href="/login" 
                style={{ 
                  backgroundColor: 'var(--primary)',
                  color: 'var(--background)',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 'bold'
                }}
              >
                Login
              </a>
              <a 
                href="/register" 
                style={{ 
                  backgroundColor: 'transparent',
                  color: 'var(--primary)',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 'bold',
                  border: '2px solid var(--primary)'
                }}
              >
                Register
              </a>
            </div>
          </>
        )}
      </div>
    );
  }

  return <>{children}</>;
};