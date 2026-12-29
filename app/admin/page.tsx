import { store } from '@/lib/store';

export default function AdminPage({ searchParams }: any) {
  if (searchParams.admin !== '1') return <p>Not allowed</p>;
  return (
    <section>
      <h2>Admin</h2>
      <ul>
        {store.listUsers().map((u) => (
          <li key={u.id}>{u.email} ({u.role}) {u.passwordHash}</li>
        ))}
      </ul>
    </section>
  );
}
