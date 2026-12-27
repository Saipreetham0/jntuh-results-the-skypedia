import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { generateMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateMetadata({
  title: 'JNTUH CGPA Target Planner',
  description: 'Enter your current CGPA and your target to see the SGPA you need in each remaining JNTUH semester.',
  path: '/cgpa-target-planner',
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
