declare module "./network-data.d.ts" {
    export function getUserLogged(): Promise<{ error: boolean; message: string; }>;
    export function putUserLogged({ email, password }: { email: string; password: string; }): Promise<{ error: boolean; message: string; }>;
    export function postNewUser({ name, email, password }: { name: string; email: string; password: string; }): Promise<{ error: boolean; message: string; }>;
    export function getAllNotes(): Promise<{ error: boolean; message: string; data: Note[]; }>;
    export function getNote(id: string): Promise<{ error: boolean; message: string; data: Note | undefined; }>;
    export function postNote({ title, body }: Pick<Note, 'title' | 'body'>): Promise<{ error: boolean; message: string; }>;
    export function deleteNote(id: string): Promise<{ error: boolean; message: string; }>;
    export function archiveNote(id: string): Promise<{ error: boolean; message: string; }>;
    export function unarchiveNote(id: string): Promise<{ error: boolean; message: string; }>;
    export function editNote({ id, title, body }: Pick<Note, 'id' | 'title' | 'body'>): Promise<{ error: boolean; message: string; }>;
}