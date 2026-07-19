import './globals.css';

import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Bell, CircleHelp, Columns3, Home, User } from 'lucide-react';

export const metadata: Metadata = {
  title: 'ExamensFragen',
  description: 'Kollaborative Staatsexamens-Fragenplattform',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#2563eb',
};

const navItems = [
  { href: '/', label: 'Übersicht', icon: Home },
  { href: '/questions/new', label: 'Frage', icon: CircleHelp },
  { href: '/kanban', label: 'Kanban', icon: Columns3 },
  { href: '/notifications', label: 'Benachrichtigungen', icon: Bell },
  { href: '/profile', label: 'Profil', icon: User },
] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <div className="min-h-screen pb-20 md:pb-0">
          <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
            <nav className="mx-auto flex max-w-7xl items-center justify-between p-4">
              <Link href="/" className="text-xl font-bold">
                ExamensFragen
              </Link>

              <div className="hidden gap-2 md:flex">
                {navItems.map(({ href, label }) => (
                  <Link
                    className="rounded-xl px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                    href={href}
                    key={href}
                  >
                    {label}
                  </Link>
                ))}
              </div>

              <Link className="btn" href="/login">
                Anmelden
              </Link>
            </nav>
          </header>

          <main className="mx-auto max-w-7xl p-4">{children}</main>

          <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t bg-white md:hidden dark:border-slate-800 dark:bg-slate-950">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                className="flex flex-col items-center gap-1 p-2 text-xs"
                href={href}
                key={href}
              >
                <Icon size={20} />
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </body>
    </html>
  );
}
