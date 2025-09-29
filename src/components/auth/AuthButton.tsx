import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

interface AuthButtonProps {
  type?: 'button' | 'submit';
  onClick?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
  loadingText?: string;
}

export const AuthButton: React.FC<AuthButtonProps> = ({
  type = 'button',
  onClick,
  children,
  disabled = false,
  loading = false,
  variant = 'primary',
  fullWidth = true,
  loadingText
}) => {
  const { t } = useLanguage();
  const defaultLoadingText = loadingText || t('loading');

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`auth-button auth-button-${variant} ${fullWidth ? 'full-width' : ''} ${
        disabled || loading ? 'disabled' : ''
      } ${loading ? 'loading' : ''}`}
      title={loading ? defaultLoadingText : undefined}
    >
      <span className={`auth-button-content ${loading ? 'loading-content' : ''}`}>
        {children}
      </span>
      {loading && (
        <div className="auth-button-spinner">
          <div className="spinner"></div>
        </div>
      )}
    </button>
  );
};