// Type definitions for Notes
export interface Note {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  archived?: boolean;
}

export interface NoteFormData {
  title: string;
  body: string;
}