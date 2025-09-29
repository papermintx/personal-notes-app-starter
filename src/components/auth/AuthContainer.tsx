import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

interface AuthContainerProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export const AuthContainer: React.FC<AuthContainerProps> = ({ 
  children, 
  title, 
  subtitle 
}) => {
  const { t } = useLanguage();
  
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <div className="logo-icon" role="img" aria-label={t('appTitle')}>📝</div>
          </div>
          <h1 className="auth-title">{title}</h1>
          {subtitle && <p className="auth-subtitle">{subtitle}</p>}
        </div>
        <div className="auth-content">
          {children}
        </div>
      </div>
      <div className="auth-background" aria-hidden="true">
        <div className="auth-blob auth-blob-1"></div>
        <div className="auth-blob auth-blob-2"></div>
        <div className="auth-blob auth-blob-3"></div>
      </div>
    </div>
  );
};