import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

interface LoadingProps {
  size?: 'small' | 'medium' | 'large';
  message?: string;
  variant?: 'default' | 'dots' | 'pulse';
}

export const Loading: React.FC<LoadingProps> = ({ 
  size = 'medium', 
  message, 
  variant = 'default' 
}) => {
  const { t } = useLanguage();
  
  const sizeClasses = {
    small: 'loading-small',
    medium: 'loading-medium', 
    large: 'loading-large'
  };

  const renderSpinner = () => {
    switch (variant) {
      case 'dots':
        return (
          <div className="loading-dots">
            <div className="dot dot-1"></div>
            <div className="dot dot-2"></div>
            <div className="dot dot-3"></div>
          </div>
        );
      
      case 'pulse':
        return (
          <div className="loading-pulse">
            <div className="pulse-circle"></div>
          </div>
        );
      
      default:
        return (
          <div className="loading-spinner">
            <div className="spinner-circle">
              <div className="spinner-inner"></div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`loading loading-${variant} ${sizeClasses[size]}`}>
      {renderSpinner()}
      {message && (
        <p className="loading-message">{message}</p>
      )}
      {!message && size !== 'small' && (
        <p className="loading-message">{t('loading')}</p>
      )}
    </div>
  );
};