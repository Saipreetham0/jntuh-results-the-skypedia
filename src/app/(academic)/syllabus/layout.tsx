import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { generateMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateMetadata({
  title: 'JNTUH Syllabus PDF 2026 - R22, R18, R16',
  description: 'Download JNTUH syllabus PDFs for CSE, ECE, EEE, ME, Civil and IT under the R22, R18 and R16 regulations, with course structure and subjects.',
  path: '/syllabus',
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
