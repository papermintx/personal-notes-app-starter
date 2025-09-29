import React from 'react';
import { NoteItem } from './NoteItem';
import type { Note } from '../../types/note';

interface NoteListProps {
  notes: Note[];
  onDelete: (id: string) => void;
  onArchive: (id: string) => void;
}

export const NoteList: React.FC<NoteListProps> = ({ notes, onDelete, onArchive }) => {
  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteItem 
          key={note.id}
          note={note}
          onDelete={onDelete}
          onArchive={onArchive}
        />
      ))}
    </div>
  );
};