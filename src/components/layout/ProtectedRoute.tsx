import React from 'react';
// @ts-ignore
import { useAuth } from '../../contexts/AuthContext.tsx';
import { useLanguage } from '../../contexts/LanguageContext';
import { Link } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();

  if (!isAuthenticated) {
    return (
      <div className="protected-route-wrapper">
        <div className="auth-required">
          <div className="auth-required-icon">🔒</div>
          <h2 className="auth-required-title">{t('authenticationRequired')}</h2>
          <p className="auth-required-message">{t('loginRequired')}</p>
          <div className="auth-required-actions">
            <Link to="/login" className="btn-login">
              {t('login')}
            </Link>
            <Link to="/register" className="btn-register"> 
              {t('register')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};