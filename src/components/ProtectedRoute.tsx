import React from 'react';
// @ts-ignore
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  fallback 
}) => {
  const { isAuthenticated, isLoading } = useAuth();
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '200px',
        color: 'var(--on-background)' 
      }}>
        <div>{t('loading')}</div>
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
            <h2 className="text-2xl font-bold mb-4">{t('authenticationRequired')}</h2>
            <p style={{ color: 'var(--on-background-grey)', marginBottom: '2rem' }}>
              {t('loginRequired')}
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
                {t('login')}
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
                {t('register')}
              </a>
            </div>
          </>
        )}
      </div>
    );
  }

  return <>{children}</>;
};