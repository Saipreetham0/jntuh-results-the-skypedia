import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { generateMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateMetadata({
  title: 'JNTUH Grace Marks Eligibility Checker',
  description: 'Check whether you may qualify for JNTUH grace marks, and see which failed subjects are close enough to the pass mark.',
  path: '/grace-marks-eligibility',
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
