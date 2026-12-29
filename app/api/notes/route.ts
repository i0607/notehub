import { store } from '@/lib/store';
import { getCurrentUser } from '@/lib/auth';

type NewNote = { title: string; body: string };

export async function POST(req: Request) {
  const body = (await req.json()) as NewNote;
  const user = getCurrentUser();
  const note = store.addNote({ ownerId: user ? user.id : 1, title: body.title, body: body.body, isPrivate: false });
  return Response.json(note, { status: 200 });
}
