import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import type { NoteFormData } from '../../types/note';

interface AddNoteInputProps {
  onAddNote: (note: NoteFormData) => Promise<void> | void;
  loading?: boolean;
}

export const AddNoteInput: React.FC<AddNoteInputProps> = ({ 
  onAddNote,
  loading = false
}) => {
  const { t } = useLanguage();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && body.trim()) {
      await onAddNote({ title, body });
      setTitle('');
      setBody('');
    }
  };

  return (
    <div className="add-note-input">
      <form onSubmit={handleSubmit}>
        <input
          className="add-note-input__title"
          type="text"
          placeholder={t('noteTitlePlaceholder') || 'Note title...'}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
          required
        />
        <textarea
          className="add-note-input__body"
          placeholder={t('noteInputPlaceholder') || 'Write your note here...'}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          disabled={loading}
          required
        />
        <div className="add-note-input__actions">
          <button 
            type="submit"
            disabled={loading || !title.trim() || !body.trim()}
            className="btn-submit"
          >
            {loading ? t('loading') : t('addNote')}
          </button>
        </div>
      </form>
    </div>
  );
};