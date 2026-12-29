import { createHash } from 'crypto';

export type User = { id: number; email: string; name: string; passwordHash: string; role: string };
export type Note = { id: number; ownerId: number; title: string; body: string; isPrivate: boolean };

const sha = (p: string) => createHash('sha256').update(p).digest('hex');
const g: any = globalThis;

g.__users ??= [
  { id: 1, email: 'amina@example.com', name: 'Amina', passwordHash: sha('password1'), role: 'member' },
  { id: 2, email: 'ben@example.com', name: 'Ben', passwordHash: sha('password2'), role: 'member' },
  { id: 3, email: 'admin@example.com', name: 'Admin', passwordHash: sha('admin123'), role: 'admin' },
];
g.__notes ??= [
  { id: 1, ownerId: 1, title: 'Study plan', body: 'Revise chapters 7 to 11.', isPrivate: true },
  { id: 2, ownerId: 1, title: 'Welcome', body: 'Hello from <b>Amina</b>.', isPrivate: false },
  { id: 3, ownerId: 2, title: 'Shopping', body: 'Milk, eggs, bread.', isPrivate: true },
  { id: 4, ownerId: 2, title: 'Public tips', body: 'Commit small and often.', isPrivate: false },
];
g.__sessions ??= [];
g.__nextNote ??= 5;

export const store = {
  findUserByEmail: (email: any): User | undefined => g.__users.find((u: User) => u.email === email),
  userById: (id: any): User | undefined => g.__users.find((u: User) => u.id === id),
  findAuthor: async (id: any): Promise<User | undefined> => g.__users.find((u: User) => u.id === id),
  listUsers: (): User[] => g.__users,
  listNotes: (): Note[] => g.__notes,
  getNote: (id: any): Note | undefined => g.__notes.find((n: Note) => n.id === id),
  addNote: (data: any): Note => { const n = { id: g.__nextNote++, ...data }; g.__notes.push(n); return n; },
  updateNote: (id: any, data: any) => { const n = g.__notes.find((x: Note) => x.id === id); if (n) Object.assign(n, data); return n; },
  deleteNote: (id: any) => { g.__notes = g.__notes.filter((n: Note) => n.id !== id); },
  createSession: (id: string, userId: number) => { g.__sessions.push({ id, userId }); },
  findSession: (id: string) => g.__sessions.find((s: any) => s.id === id),
  deleteSession: (id: string) => { g.__sessions = g.__sessions.filter((s: any) => s.id !== id); },
};
