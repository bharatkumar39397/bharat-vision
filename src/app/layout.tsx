import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { SplashScreen } from '@/components/layout/SplashScreen';

export const metadata: Metadata = {
  title: 'Bharat Vision | Elite Social Networking',
  description: 'Bharat Vision is a world-class, elite-level social media platform for professionals and visionaries.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary/30">
        <FirebaseClientProvider>
          <SplashScreen />
          {children}
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}