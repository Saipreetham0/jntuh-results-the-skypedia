import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { generateMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateMetadata({
  title: 'JNTUH Results Blog | Guides, Tips & Academic Resources',
  description: 'Guides on JNTUH results, CGPA calculation, the grading system, attendance and clearing backlogs, checked against the regulations.',
  path: '/blog',
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
