import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import { ThemeProvider } from '@/lib/theme';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  title: 'Invoice Maker',
  description: 'Create and manage invoices with ease',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
        <ThemeProvider>
          <Navbar />
          <main className="py-8 px-4 sm:px-6 lg:px-8">{children}</main>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}

