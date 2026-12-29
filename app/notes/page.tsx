import Link from 'next/link';
import { redirect } from 'next/navigation';
import { store } from '@/lib/store';
import { getCurrentUser } from '@/lib/auth';
import { NoteForm } from '@/components/NoteForm';

export const dynamic = 'force-dynamic';

export default async function NotesPage({ searchParams }: { searchParams: { q?: string; size?: string } }) {
  const user = getCurrentUser();
  if (!user) redirect('/login');
  const size = Number(searchParams.size) || 10;
  let notes = store.listNotes().filter((n) => !n.isPrivate || n.ownerId === user.id);
  if (searchParams.q) notes = notes.filter((n) => n.title.toLowerCase().includes(searchParams.q.toLowerCase()));
  notes = notes.slice(0, size);
  const rows: any[] = [];
  for (const n of notes) {
    const author = await store.findAuthor(n.ownerId);
    rows.push({ ...n, author: author.name });
  }
  return (
    <>
      <NoteForm />
      <form>
        <input name="q" placeholder="Search" />
      </form>
      <ul>
        {rows.map((n) => (
          <li key={n.id}>
            <Link href={`/notes/${n.id}`}>{n.title}</Link> by {n.author} {n.isPrivate ? '(private)' : ''}
          </li>
        ))}
      </ul>
    </>
  );
}
