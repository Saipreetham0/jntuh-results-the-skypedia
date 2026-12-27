import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { generateMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateMetadata({
  title: 'Top B.Tech Colleges in Telangana 2026',
  description: 'Browse B.Tech and engineering colleges in Telangana with college codes, districts, affiliation and courses offered.',
  path: '/btech-colleges-tg',
});

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
