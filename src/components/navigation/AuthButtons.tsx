import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";

interface AuthButtonsProps {
  isMobile?: boolean;
  onClose?: () => void;
}

export const AuthButtons: React.FC<AuthButtonsProps> = ({ isMobile = false, onClose }) => {
  const { t } = useLanguage();

  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  if (isMobile) {
    return (
      <div className="mobile-auth-buttons">
        <Link to="/login" onClick={handleLinkClick}>
          <button className="mobile-auth-btn mobile-login-btn">
            {t('login')}
          </button>
        </Link>
        <Link to="/register" onClick={handleLinkClick}>
          <button className="mobile-auth-btn mobile-register-btn">
            {t('register')}
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="auth-buttons">
      <Link to="/login">
        <button className="auth-btn login-btn">
          {t('login')}
        </button>
      </Link>
      <Link to="/register">
        <button className="auth-btn register-btn">
          {t('register')}
        </button>
      </Link>
    </div>
  );
};