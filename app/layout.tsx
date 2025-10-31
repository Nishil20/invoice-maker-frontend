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
      <body className="antialiased retro-bg min-h-screen transition-colors relative overflow-x-hidden">
        <ThemeProvider>
          {/* Subtle decorative elements */}
          <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute top-10 right-10 text-2xl floating opacity-20">✨</div>
            <div className="absolute bottom-20 left-10 text-2xl sparkle opacity-20">💫</div>
            <div className="hidden lg:block absolute top-1/2 right-1/4 text-3xl floating-slow opacity-15">⭐</div>
          </div>
          
          <div className="relative z-10">
            <Navbar />
            <main className="py-8 px-4 sm:px-6 lg:px-8">{children}</main>
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}

