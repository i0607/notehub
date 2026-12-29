import { notFound } from 'next/navigation';
import { store } from '@/lib/store';
import { updateNote, deleteNote } from '../actions';

export const dynamic = 'force-dynamic';

export default function NotePage({ params }: any) {
  const note = store.getNote(Number(params.id));
  if (!note) notFound();
  return (
    <article>
      <h2>{note.title}</h2>
      <div dangerouslySetInnerHTML={{ __html: note.body }} />
      <form action={updateNote}>
        <input type="hidden" name="id" value={note.id} />
        <input name="title" defaultValue={note.title} aria-label="Title" />
        <button>Rename</button>
      </form>
      <form action={deleteNote}>
        <input type="hidden" name="id" value={note.id} />
        <button>Delete</button>
      </form>
    </article>
  );
}
