import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Language, LanguageContextType, LanguageProviderProps } from '../types/language';
import { getTranslation } from '../locales';

// Re-export types for convenience
export type { Language, LanguageContextType } from '../types/language';

// Create context with undefined as default
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Check if language is stored in localStorage
    const savedLanguage = localStorage.getItem('language') as Language | null;
    // Default to Indonesian since you're using Indonesian in your app
    return savedLanguage || 'id';
  });

  useEffect(() => {
    // Apply language to document (useful for screen readers and SEO)
    document.documentElement.setAttribute('lang', language === 'id' ? 'id-ID' : 'en-US');
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = (): void => {
    setLanguageState(prevLang => prevLang === 'en' ? 'id' : 'en');
  };

  const setLanguage = (lang: Language): void => {
    setLanguageState(lang);
  };

  // Translation function
  const t = (key: string): string => {
    const translations = getTranslation(language);
    // Type assertion to access dynamic keys
    const translation = (translations as any)[key];
    
    if (!translation) {
      console.warn(`Translation key "${key}" not found for language "${language}"`);
      return key; // Return the key if translation not found
    }
    
    return translation;
  };

  const value: LanguageContextType = {
    language,
    toggleLanguage,
    setLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};