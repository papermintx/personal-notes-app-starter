import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";
// @ts-ignore
import { useAuth } from "../../contexts/AuthContext.tsx";
import { FaSignOutAlt, FaCog } from "react-icons/fa";
import { UserInfo } from "./UserInfo";
import { AuthButtons } from "./AuthButtons";
import { NavLinks } from "./NavLinks";

interface DesktopNavigationProps {}

export const DesktopNavigation: React.FC<DesktopNavigationProps> = () => {
  const { t } = useLanguage();
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  const isActivePath = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="nav-desktop">
      {isAuthenticated ? (
        <>
          <UserInfo user={user} />
          <button 
            onClick={logout}
            className="button-logout"
            title={t('logout')}
          >
            <FaSignOutAlt size={24} />
          </button>
          <NavLinks />
        </>
      ) : (
        <>
          <AuthButtons />
          <Link to="/settings">
            <button className={`nav-link settings-only ${isActivePath('/settings') ? 'nav-link-active' : ''}`} title={t('settings')}>
              <FaCog size={20} />
            </button>
          </Link>
        </>
      )}
    </div>
  );
};