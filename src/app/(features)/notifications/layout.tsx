import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { generateMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateMetadata({
  title: 'JNTUH Notifications: Latest Results & Exams',
  description: 'Stay updated with the latest JNTUH notifications, circulars, exam schedules, and result announcements.',
  path: '/notifications',
});

export default function NotificationsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
