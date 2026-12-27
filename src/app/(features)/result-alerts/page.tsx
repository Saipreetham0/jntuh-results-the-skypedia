import { Metadata } from 'next';
import { generateMetadata } from '@/lib/metadata';
import { SubscriptionForm } from '@/components/features/result-alerts';

export const metadata: Metadata = generateMetadata({
  title: 'JNTUH Result Updates by Email',
  description: 'Subscribe for JNTUH result news and announcements by email. Free, and you can unsubscribe any time.',
  path: '/result-alerts',
  keywords: ['JNTUH result alerts', 'JNTUH notifications', 'result notification', 'email alerts', 'JNTUH updates'],
});

export default function ResultAlertsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <SubscriptionForm />
    </div>
  );
}
