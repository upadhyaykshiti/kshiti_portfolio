import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../styles/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Kshiti Upadhyay — Full Stack Developer',
  description:
    'Full Stack Developer with 4+ years of experience in React, Next.js, Node.js, Python, and AWS. Building scalable web and mobile applications.',
  keywords: [
    'Full Stack Developer',
    'React',
    'Next.js',
    'Node.js',
    'Python',
    'AWS',
    'TypeScript',
    'Kshiti Upadhyay',
  ],
  authors: [{ name: 'Kshiti Upadhyay' }],
  openGraph: {
    title: 'Kshiti Upadhyay — Full Stack Developer',
    description: '4+ years building scalable web & mobile apps with React, Next.js, Python, and AWS.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
