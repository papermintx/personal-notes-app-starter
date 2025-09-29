import React from 'react';
import { NoteList } from './NoteList';
import { NoteEmpty } from './NoteEmpty';
import { Loading } from '../ui/Loading';
import { ErrorMessage } from '../ui/ErrorMessage';
import type { Note } from '../../types/note';

interface NotesWrapperProps {
  notes: Note[];
  onDelete: (id: string) => void;
  onArchive: (id: string) => void;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  emptyMessage?: string;
}

export const NotesWrapper: React.FC<NotesWrapperProps> = ({ 
  notes, 
  onDelete, 
  onArchive, 
  loading, 
  error, 
  onRetry,
  emptyMessage 
}) => {
  if (loading) {
    return <Loading size="medium" variant="dots" />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (notes.length === 0) {
    return <NoteEmpty message={emptyMessage} />;
  }

  return (
    <NoteList 
      notes={notes}
      onDelete={onDelete}
      onArchive={onArchive}
    />
  );
};