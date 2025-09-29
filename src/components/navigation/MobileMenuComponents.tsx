import React from "react";
import { useLanguage } from "../../contexts/LanguageContext";
// @ts-ignore
import { useAuth } from "../../contexts/AuthContext.tsx";
import { FaSignOutAlt } from "react-icons/fa";

interface MobileMenuHeaderProps {
  onClose: () => void;
}

export const MobileMenuHeader: React.FC<MobileMenuHeaderProps> = ({ onClose }) => {
  const { t } = useLanguage();

  return (
    <div className="mobile-menu-header">
      <h3 className="mobile-menu-title">
        {t('menu') || 'Menu'}
      </h3>
      <button
        onClick={onClose}
        className="mobile-close-btn"
      >
        <svg className="close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

interface MobileLogoutButtonProps {
  onClose: () => void;
}

export const MobileLogoutButton: React.FC<MobileLogoutButtonProps> = ({ onClose }) => {
  const { t } = useLanguage();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className="mobile-logout-section">
      <button
        onClick={handleLogout}
        className="mobile-logout-btn"
      >
        <span><FaSignOutAlt /></span>
        <span>{t('logout')}</span>
      </button>
    </div>
  );
};