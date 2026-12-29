import { redirect } from 'next/navigation';
import { login } from '@/lib/auth';

export default function LoginPage({ searchParams }: any) {
  async function action(formData: FormData) {
    'use server';
    const r: any = await login(String(formData.get('email')), String(formData.get('password')));
    if (r.error) redirect('/login?error=' + encodeURIComponent(r.error));
    redirect('/notes');
  }
  return (
    <form action={action}>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" />
      <p className="error">{searchParams.error}</p>
      <button>Log in</button>
    </form>
  );
}
