import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PostHogProvider } from '@/components/PostHogProvider';

export const metadata: Metadata = {
  title: 'IAmTheAgency - Grants & Credits for Black Women Founders',
  description: 'Discover micro-grants, startup credits, and resources specifically for bootstrapped Black women entrepreneurs.',
  keywords: ['grants', 'black women founders', 'startup credits', 'small business', 'women entrepreneurs'],
  authors: [{ name: 'IAmTheAgency' }],
  openGraph: {
    title: 'IAmTheAgency - Grants & Credits for Black Women Founders',
    description: 'Discover micro-grants, startup credits, and resources specifically for bootstrapped Black women entrepreneurs.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IAmTheAgency - Grants & Credits for Black Women Founders',
    description: 'Discover micro-grants, startup credits, and resources specifically for bootstrapped Black women entrepreneurs.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <PostHogProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </PostHogProvider>
      </body>
    </html>
  );
}
