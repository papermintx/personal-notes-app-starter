import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  onRetry,
  className = '' 
}) => {
  const { t } = useLanguage();
  
  const defaultMessage = message || t('error') || 'Something went wrong';

  return (
    <div className={`error-container ${className}`}>
      <p className="error-message">{defaultMessage}</p>
      {onRetry && (
        <button 
          onClick={onRetry} 
          className="retry-button"
        >
          {t('retry') || 'Try Again'}
        </button>
      )}
    </div>
  );
};