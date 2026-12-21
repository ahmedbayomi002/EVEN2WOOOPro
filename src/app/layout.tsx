import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { APP_DESCRIPTION, APP_NAME } from '@/shared/config/app';
import { DEFAULT_LOCALE, getLocaleDirection } from '@/shared/config/locale';
import { AppShell } from '@/shared/ui/app-shell';

import './globals.css';

export const metadata: Metadata = {
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const locale = DEFAULT_LOCALE;

  return (
    <html lang={locale} dir={getLocaleDirection(locale)}>
      <body className="min-h-screen bg-ink-950 font-sans text-slate-100 antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
