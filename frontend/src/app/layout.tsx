import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AI Cooking Planner — Your Personalized Meal Plan',
  description:
    'Generate a complete personalized meal plan for breakfast, lunch, and dinner with grocery lists, budget analysis, and cooking timeline using Google Gemini AI.',
  keywords: [
    'AI meal planner', 'cooking planner', 'meal plan generator',
    'grocery list', 'budget meal planning', 'Gemini AI cooking',
  ],
  authors: [{ name: 'AI Cooking Planner' }],
  robots: 'index, follow',
  openGraph: {
    title: 'AI Cooking Planner',
    description: 'Your personalized AI-powered meal planning assistant',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f0a1e',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`} suppressHydrationWarning>
      <body className="min-h-screen bg-surface antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a1330',
              color: '#f8f4ff',
              border: '1px solid #2d2250',
              borderRadius: '12px',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#00d4aa', secondary: '#0f0a1e' },
            },
            error: {
              iconTheme: { primary: '#ff4da6', secondary: '#0f0a1e' },
            },
          }}
        />
      </body>
    </html>
  );
}
