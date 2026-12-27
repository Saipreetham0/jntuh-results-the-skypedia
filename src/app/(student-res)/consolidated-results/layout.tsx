import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { generateMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateMetadata({
  title: 'JNTUH Consolidated Results: All Semesters',
  description: 'View your JNTUH results for all semesters in one place, with CGPA, SGPA trend, subject grades and credits earned.',
  path: '/consolidated-results',
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
