import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { generateMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateMetadata({
  title: 'JNTUH Class Toppers & Batch Analytics',
  description: 'See the JNTUH class toppers for your batch, compare your CGPA ranking, and view grade distribution charts.',
  path: '/class-toppers',
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
