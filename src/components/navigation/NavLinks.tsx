import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";
import { FaArchive, FaCog, FaRegStickyNote } from "react-icons/fa";

interface NavLinksProps {
  isMobile?: boolean;
  onClose?: () => void;
}

export const NavLinks: React.FC<NavLinksProps> = ({ isMobile = false, onClose }) => {
  const { t } = useLanguage();
  const location = useLocation();

  const isActivePath = (path: string) => {
    return location.pathname === path;
  };

  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  if (isMobile) {
    return (
      <div className="mobile-nav-links">
        <Link to="/" onClick={handleLinkClick}>
          <button className={`mobile-nav-btn ${isActivePath('/') ? 'mobile-nav-btn-active' : ''}`}>
            <span className="mobile-nav-icon">
              <FaRegStickyNote />
            </span>
            <span>{t('active')}</span>
          </button>
        </Link>
        <Link to="/archive" onClick={handleLinkClick}>
          <button className={`mobile-nav-btn ${isActivePath('/archive') ? 'mobile-nav-btn-active' : ''}`}>
            <span className="mobile-nav-icon">
              <FaArchive />
            </span>
            <span>{t('archive')}</span>
          </button>
        </Link>
        <Link to="/settings" onClick={handleLinkClick}>
          <button className={`mobile-nav-btn ${isActivePath('/settings') ? 'mobile-nav-btn-active' : ''}`}>
            <span className="mobile-nav-icon">
              <FaCog />
            </span>
            <span>{t('settings')}</span>
          </button>
        </Link>
      </div>
    );
  }

  return (
    <nav className="navigation">
      <ul className="nav-list">
        <li>
          <Link to="/">
            <button className={`nav-link ${isActivePath('/') ? 'nav-link-active' : ''}`}>
              {t('active')}
            </button>
          </Link>
        </li>
        <li>
          <Link to="/archive">
            <button className={`nav-link ${isActivePath('/archive') ? 'nav-link-active' : ''}`}>
              {t('archive')}
            </button>
          </Link>
        </li>
        <li>
          <Link to="/settings">
            <button className={`nav-link ${isActivePath('/settings') ? 'nav-link-active' : ''}`} title={t('settings')}>
              <FaCog size={24} />
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};