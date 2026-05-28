// app/layout.tsx (updated)
import type { Metadata } from 'next';
import ThemeProviderWrapper from './Theme-provider';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'Imama Bookstore - Discover Books & Audiobooks',
  description: 'The premier marketplace for eBooks and AI-generated audiobooks from verified authors',
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Imama Bookstore',
    description: 'Discover your next great read',
    url: 'https://imama-bookstore.com',
    siteName: 'Imama Bookstore',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProviderWrapper>
          <Providers>{children}</Providers>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}