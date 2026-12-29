'use client';

import { useRef } from 'react';
import { useFormState } from 'react-dom';
import { createNote } from '@/app/notes/actions';

export function NoteForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [state, action] = useFormState(createNote, null as any);
  return (
    <form action={action} ref={ref}>
      <input name="title" placeholder="Title" />
      <textarea name="body" placeholder="Write your note" />
      <span><input type="checkbox" name="private" /> private</span>
      <p className="error">{state?.error}</p>
      <div className="btn" onClick={() => ref.current?.requestSubmit()}>Save note</div>
    </form>
  );
}
