import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

interface NoteEmptyProps {
  message?: string;
}

export const NoteEmpty: React.FC<NoteEmptyProps> = ({ message }) => {
  const { t } = useLanguage();
  
  return (
    <div className="notes-empty">
      <div className="empty-icon">📝</div>
      <p className="empty-message">
        {message || t('noNotes')}
      </p>
    </div>
  );
};