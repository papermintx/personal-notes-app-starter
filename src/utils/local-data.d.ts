export interface Note {
    id: string;
    title: string;
    body: string;
    createdAt: string;
    archived: boolean;
}

declare module "./local-data.d.ts" {
    export function getAllNotes(): Note[];
    export function getNote(id: string): Note | undefined;
    export function getActiveNotes(): Note[];
    export function getArchivedNotes(): Note[];
    export function addNote({ title, body }: Pick<Note, 'title' | 'body'>): void;
    export function deleteNote(id: string): void;
    export function archiveNote(id: string): void;
    export function unarchiveNote(id: string): void;
    export function editNote({ id, title, body }: Pick<Note, 'id' | 'title' | 'body'>): void;
}