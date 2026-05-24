import type { Metadata } from 'next';
import './globals.css';
import AuthProvider from '@/components/AuthProvider';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'MindSparks — Share and Collaborate on Creative Ideas',
  description: 'A social hub where creators, developers, and thinkers share their ideas, collect feedback, and find collaborators.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navigation />
          <main className="container" style={{ paddingBottom: '80px' }}>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
