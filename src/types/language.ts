// Type definitions for internationalization (i18n)
export type Language = 'en' | 'id'; // English and Indonesian

export interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string; // Translation function
}

export interface LanguageProviderProps {
  children: React.ReactNode;
}

// Translation keys interface for type safety
export interface Translations {
  // App general
  appTitle: string;
  
  // Navigation
  active: string;
  archive: string;
  login: string;
  register: string;
  logout: string;
  welcome: string;
  
  // Pages
  homePage: string;
  archivePage: string;
  addNotePage: string;
  
  // Notes
  noteTitle: string;
  noteBody: string;
  addNote: string;
  deleteNote: string;
  archiveNote: string;
  unarchiveNote: string;
  searchNotes: string;
  noNotes: string;
  noteNotFound: string;
  activeNoteTitle: string;
  archiveNoteTitle: string;
  noteTitlePlaceholder: string;
  noteInputPlaceholder: string;
  
  // Auth
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  loginButton: string;
  registerButton: string;
  loginSuccess: string;
  registerSuccess: string;
  loginFailed: string;
  registerFailed: string;
  registerHere: string;
  loginHere: string;
  enterEmail: string;
  enterPassword: string;
  loggingIn: string;
  loginSubtitle: string;
  registerSubtitle: string;
  dontHaveAccount: string;
  haveAccount: string;
  passwordMismatch: string;
  passwordTooShort: string;
  confirmPasswordPlaceholder: string;
  
  // ProtectedRoute
  authenticationRequired: string;
  loginRequired: string;
  
  // Settings
  settings: string;
  appearance: string;
  language: string;
  theme: string;
  darkMode: string;
  lightMode: string;
  indonesian: string;
  english: string;
  settingsDescription: string;
  themeSettings: string;
  languageSettings: string;
  currentTheme: string;
  currentLanguage: string;
  
  // Mobile Navigation
  menu: string;
  preferences: string;
  
  // Notes specific
  noNotesMessage: string;
  noArchivedNotesMessage: string;
  loadingNotes: string;
  
  // Common
  save: string;
  cancel: string;
  edit: string;
  delete: string;
  loading: string;
  error: string;
  success: string;
  retry: string;
  required: string;
  showPassword: string;
  hidePassword: string;
  fullNamePlaceholder: string;
  adding: string;
  
}