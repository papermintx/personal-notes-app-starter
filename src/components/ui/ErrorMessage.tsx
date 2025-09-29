import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { FaExclamationTriangle, FaRedo } from 'react-icons/fa';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  showIcon?: boolean;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  onRetry, 
  showIcon = true 
}) => {
  const { t } = useLanguage();

  return (
    <div className="error-message">
      {showIcon && (
        <div className="error-icon">
          <FaExclamationTriangle />
        </div>
      )}
      <div className="error-content">
        <p className="error-text">{message}</p>
        {onRetry && (
          <button 
            onClick={onRetry} 
            className="error-retry-btn"
            type="button"
          >
            <FaRedo className="retry-icon" />
            {t('retry')}
          </button>
        )}
      </div>
    </div>
  );
};