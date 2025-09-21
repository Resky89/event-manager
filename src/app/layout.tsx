import '../styles/globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import AppLayout from '../components/layout/AppLayout';

export const metadata: Metadata = {
  title: 'Event Manager',
  description: 'A comprehensive event management application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>
        <AuthProvider>
          <ThemeProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
              <AppLayout>{children}</AppLayout>
            </div>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}