import React from 'react';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle } from 'react-icons/fa';

interface AuthMessageProps {
  message: string;
  type: 'success' | 'error' | 'info';
}

export const AuthMessage: React.FC<AuthMessageProps> = ({ message, type }) => {
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <FaCheckCircle />;
      case 'error':
        return <FaExclamationCircle />;
      case 'info':
        return <FaInfoCircle />;
      default:
        return null;
    }
  };

  return (
    <div className={`auth-message auth-message-${type}`}>
      <div className="auth-message-icon">
        {getIcon()}
      </div>
      <div className="auth-message-text">
        {message}
      </div>
    </div>
  );
};