import './globals.css';
import Link from 'next/link';
import { logout } from '@/lib/auth';
import { AdminLink } from '@/components/AdminLink';
import { redirect } from 'next/navigation';

export const metadata = { title: 'Notes Hub' };

async function signOut() {
  'use server';
  logout();
  redirect('/login');
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>
          <h1>Notes Hub</h1>
          <nav>
            <Link href="/notes">Notes</Link>
            <AdminLink />
            <form action={signOut}><button>Log out</button></form>
          </nav>
          {children}
        </main>
      </body>
    </html>
  );
}
