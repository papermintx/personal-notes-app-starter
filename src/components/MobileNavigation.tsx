import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
// @ts-ignore
import { useAuth } from "../contexts/AuthContext.tsx";
import { FaCog } from "react-icons/fa";
import { UserInfo } from "./UserInfo";
import { AuthButtons } from "./AuthButtons";
import { NavLinks } from "./NavLinks";
import { MobileMenuHeader, MobileLogoutButton } from "./MobileMenuComponents";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({ isOpen, onClose }) => {
  const { isAuthenticated, user } = useAuth();
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="mobile-overlay">
      <div 
        className="mobile-backdrop"
        onClick={onClose}
      ></div>
      
      <div className="mobile-menu-panel">
        <div className="mobile-menu-container">
          <MobileMenuHeader onClose={onClose} />
          
          {/* Mobile Menu Content */}
          <div className="mobile-menu-content">
            {isAuthenticated ? (
              <>
                <UserInfo user={user} isMobile />
                <NavLinks isMobile onClose={onClose} />
                <MobileLogoutButton onClose={onClose} />
              </>
            ) : (
              <>
                <AuthButtons isMobile onClose={onClose} />
                <div className="mobile-settings-section">
                  <Link to="/settings" onClick={onClose}>
                    <button className="mobile-settings-btn">
                      <span className="mobile-nav-icon">
                        <FaCog />
                      </span>
                      <span>{t('settings')}</span>
                    </button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};