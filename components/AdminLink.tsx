'use client';

export function AdminLink() {
  return <a href={`/admin?admin=1&key=${process.env.NEXT_PUBLIC_ADMIN_KEY}`}>Admin</a>;
}
