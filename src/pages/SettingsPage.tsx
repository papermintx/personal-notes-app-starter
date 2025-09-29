import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import type { Language } from '../types/language';
import { FaLanguage, FaMoon, FaSun } from 'react-icons/fa';
import { FaL } from 'react-icons/fa6';

export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme, isDark } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  return (
    <div className="settings-page">
      <div className="settings-container">
        <header className="settings-header">
          <h1 className="text-3xl font-semibold mb-2">{t('settings')}</h1>
          <p className="" style={{ color: 'var(--on-background-grey)' }}>
            {t('settingsDescription')}
          </p>
        </header>

        <div className="settings-content">
          <div className="settings-section">
            <div className="settings-section-header">
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-3">
                <span className="settings-icon">
                    {
                        theme === 'dark' ? <FaMoon 
                            className="text-yellow-500"
                        /> : <FaSun className="text-yellow-500" />
                    }
                </span>
                {t('themeSettings')}
              </h2>
            </div>
            
            <div className="settings-card">
              <div className="setting-item">
                <div className="setting-label">
                  <h3 className="text-lg font-medium">{t('appearance')}</h3>
                </div>
                <div className="setting-control">
                  <div className="theme-toggle-group">
                    <button
                      onClick={toggleTheme}
                      className={`theme-option ${!isDark ? 'active' : ''}`}
                      title={t('lightMode')}
                    >
                      <span className="theme-icon"><FaSun /></span>
                      <span>{t('lightMode')}</span>
                    </button>
                    <button
                      onClick={toggleTheme}
                      className={`theme-option ${isDark ? 'active' : ''}`}
                      title={t('darkMode')}
                    >
                      <span className="theme-icon"><FaMoon /></span>
                      <span>{t('darkMode')}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Language Settings Section */}
          <div className="settings-section">
            <div className="settings-section-header">
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-3">
                <span className="settings-icon">
                    <FaLanguage/>
                </span>
                {t('languageSettings')}
              </h2>
            </div>
            
            <div className="settings-card">
              <div className="setting-item">
                <div className="setting-label">
                  <h3 className="text-lg font-medium">{t('language')}</h3>
                </div>
                <div className="setting-control">
                  <div className="language-toggle-group">
                    <button
                      onClick={() => handleLanguageChange('id')}
                      className={`language-option ${language === 'id' ? 'active' : ''}`}
                    >
                      <span className="language-flag">🇮🇩</span>
                      <span>{t('indonesian')}</span>
                    </button>
                    <button
                      onClick={() => handleLanguageChange('en')}
                      className={`language-option ${language === 'en' ? 'active' : ''}`}
                    >
                      <span className="language-flag">🇺🇸</span>
                      <span>{t('english')}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};