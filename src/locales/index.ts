// Centralized translations export
import { en } from './en';
import { id } from './id';
import type { Language } from '../types/language';

export const translations = {
  en,
  id
};

// Helper function to get translation by language
export const getTranslation = (language: Language) => {
  return translations[language];
};

// Export individual translations
export { en, id };