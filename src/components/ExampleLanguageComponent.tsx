// Example of how to use the language context in any component

import React from 'react';
import { useLanguage, type Language } from '../contexts/LanguageContext';

export const ExampleLanguageComponent: React.FC = () => {
  const { language, toggleLanguage, setLanguage, t } = useLanguage();

  return (
    <div>
      <h3>Current Language: {language === 'en' ? 'English' : 'Indonesian'}</h3>
      
      {/* Using translation function */}
      <p>{t('appTitle')}</p>
      <p>{t('welcome')}: John Doe</p>
      
      {/* Language controls */}
      <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
        <button onClick={toggleLanguage}>
          {t('language') === 'en' ? 'Switch to Indonesian' : 'Switch to English'}
        </button>
        
        <button onClick={() => setLanguage('en')}>
          Set English
        </button>
        
        <button onClick={() => setLanguage('id')}>
          Set Indonesian
        </button>
      </div>
      
      {/* Display some translated text */}
      <div style={{ marginTop: '2rem', border: '1px solid #ccc', padding: '1rem' }}>
        <h4>{t('noteTitle')}</h4>
        <p>{t('noteBody')}</p>
        <button>{t('save')}</button>
        <button>{t('cancel')}</button>
      </div>
    </div>
  );
};

// You can also create utility functions that use the language
export const getLocalizedDate = (date: Date, language: Language) => {
  const locale = language === 'id' ? 'id-ID' : 'en-US';
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Custom hook for formatted dates
export const useLocalizedDate = (date: Date) => {
  const { language } = useLanguage();
  return getLocalizedDate(date, language);
};