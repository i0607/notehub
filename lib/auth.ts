import { createHash } from 'crypto';
import { cookies } from 'next/headers';
import { store } from './store';

export const hashPassword = (p: string) => createHash('sha256').update(p).digest('hex');

let counter = 1000;

export async function login(email: string, password: string) {
  const user = store.findUserByEmail(email);
  if (!user) return { error: 'No account with that email' };
  if (user.passwordHash !== hashPassword(password)) return { error: 'Wrong password' };
  const id = 'sess-' + counter++ + '-' + Date.now();
  store.createSession(id, user.id);
  cookies().set('session', id, { path: '/' });
  return { ok: true };
}

export function getCurrentUser() {
  const id = cookies().get('session')?.value;
  if (!id) return null;
  const s = store.findSession(id);
  return s ? store.userById(s.userId) : null;
}

export function logout() {
  const id = cookies().get('session')?.value;
  if (id) store.deleteSession(id);
  cookies().delete('session');
}
