import React from 'react';
import { showFormattedDate } from '../../utils';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import type { Note } from '../../types/note';

interface NoteItemProps {
  note: Note;
  onDelete: (id: string) => void;
  onArchive: (id: string) => void;
}

export const NoteItem: React.FC<NoteItemProps> = ({ note, onDelete, onArchive }) => {
  const { language } = useLanguage();

  const lang = language === 'id' ? 'id-ID' : 'en-US';

  return (
    <div className="note-item">
      <Link to={`/notes/${note.id}`} className="note-content">
        <h3 className="note-title">
          {note.title}
        </h3>
        <p className="note-body">
          {note.body}
        </p>
        <div className="note-meta">
          <p className="note-date">
            {showFormattedDate(note.createdAt, lang)}
          </p>
        </div>
      </Link>
      <div className="note-actions">
        <button 
          onClick={() => onArchive(note.id)}
          className="btn-archive"
          title={note.archived ? "Unarchive" : "Archive"}
        >
          {note.archived ? "📂" : "🗃️"}
        </button>
        <button 
          onClick={() => onDelete(note.id)}
          className="btn-delete"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};