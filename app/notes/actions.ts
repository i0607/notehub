'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { noteSchema } from '@/lib/schemas';
import { store } from '@/lib/store';
import { getCurrentUser } from '@/lib/auth';

export async function createNote(prev: any, formData: FormData) {
  const user = getCurrentUser();
  if (!user) return { error: 'Please log in' };
  try {
    const parsed = noteSchema.parse({ title: formData.get('title'), body: formData.get('body') });
    store.addNote({ ownerId: user.id, ...parsed, isPrivate: formData.get('private') === 'on' });
    return { ok: true };
  } catch (e) {
    return { error: String(e) };
  }
}

export async function updateNote(formData: FormData) {
  const user = getCurrentUser();
  if (!user) return;
  const id = Number(formData.get('id'));
  store.updateNote(id, { title: String(formData.get('title')) });
  revalidatePath('/notes');
  revalidatePath(`/notes/${id}`);
}

export async function deleteNote(formData: FormData) {
  store.deleteNote(Number(formData.get('id')));
  revalidatePath('/notes');
  redirect('/notes');
}
